"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { meetsDifficulty, serializeBlock, sha256 } from "@/lib/crypto";

/** Genesis "previous hash" — 64 zeros, as on a real chain's first block. */
export const GENESIS_PREV_HASH = "0".repeat(64);

/** Per-block verification status used by the integrity panels + badges. */
export type BlockStatus = "verified" | "mismatch" | "broken" | "reverify";

/** Raw, user-editable block fields plus the hash + time captured when mined. */
interface BlockInput {
  data: string;
  nonce: number;
  /** Hash stored at the moment this block was successfully mined (null = unmined). */
  minedHash: string | null;
  /** Previous-hash this block committed to when it was mined. */
  minedPrevHash: string | null;
  /** Epoch ms when the block was mined (null = unmined). */
  minedAt: number | null;
}

/** Fully-derived block including its live hash, integrity and validity. */
export interface ChainBlock {
  index: number;
  data: string;
  nonce: number;
  previousHash: string;
  /** Current (continuously recalculated) hash. */
  hash: string;
  /** Hash stored when the block was mined (null if never mined). */
  storedHash: string | null;
  /** Epoch ms when the block was mined. */
  minedAt: number | null;
  /** Current hash satisfies the difficulty target. */
  mined: boolean;
  /** This block's OWN data/nonce changed after it was mined. */
  tampered: boolean;
  /** Mined, integrity intact, meets difficulty AND every earlier block valid. */
  valid: boolean;
  /** Compact status used by badges. */
  status: BlockStatus;
  /** Human-readable reason when the block is invalid. */
  invalidReason: string | null;
}

/** Live state shown while a block is being mined. */
export interface MiningState {
  index: number;
  nonce: number;
  hash: string;
  attempts: number;
}

/** Snapshot entry produced by the "Verify Blockchain" pass. */
export interface VerificationEntry {
  index: number;
  valid: boolean;
  reason: string | null;
}

/** Cumulative simulator statistics. */
export interface SimStats {
  miningAttempts: number;
  blocksMined: number;
  hashRate: number;
  verificationTimeMs: number;
}

const DEFAULT_BLOCKS: BlockInput[] = [
  {
    data: "Hi, I am Siddharth Trivedi",
    nonce: 0,
    minedHash: null,
    minedPrevHash: null,
    minedAt: null,
  },
  {
    data: "From LDRP-ITR",
    nonce: 0,
    minedHash: null,
    minedPrevHash: null,
    minedAt: null,
  },
];

const MAX_ATTEMPTS = 5_000_000; // safety cap to avoid an infinite loop

const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

/**
 * Pure async derivation of the full chain (hashes, integrity, status) from raw
 * inputs. Shared by the live recompute effect and the verification pass so the
 * two can never disagree.
 */
async function computeChain(
  raw: BlockInput[],
  diff: number
): Promise<ChainBlock[]> {
  const result: ChainBlock[] = [];
  let previousHash: string = GENESIS_PREV_HASH;
  let prevValid: boolean = true;

  for (let i = 0; i < raw.length; i++) {
    const { data, nonce, minedHash, minedPrevHash, minedAt } = raw[i];
    const hash = await sha256(
      serializeBlock({ index: i, data, previousHash, nonce })
    );

    const mined: boolean = meetsDifficulty(hash, diff);
    const hasStored: boolean = minedHash !== null;
    const hashMatches: boolean = hasStored && hash === minedHash;
    const prevHashMatches: boolean = !hasStored
      ? true
      : previousHash === minedPrevHash;
    const tampered: boolean = hasStored && prevHashMatches && !hashMatches;
    const valid: boolean = hasStored && hashMatches && mined && prevValid;

    let status: BlockStatus;
    let invalidReason: string | null = null;
    if (!hasStored) {
      status = "reverify";
      invalidReason = "Not mined yet";
    } else if (!prevHashMatches) {
      status = "broken";
      invalidReason = "Previous Hash Mismatch";
    } else if (!hashMatches) {
      status = "mismatch";
      invalidReason = "Block data modified after mining";
    } else if (!mined) {
      status = "reverify";
      invalidReason = "Hash no longer meets difficulty";
    } else if (!prevValid) {
      status = "broken";
      invalidReason = "Earlier block is invalid";
    } else {
      status = "verified";
    }

    result.push({
      index: i,
      data,
      nonce,
      previousHash,
      hash,
      storedHash: minedHash,
      minedAt,
      mined,
      tampered,
      valid,
      status,
      invalidReason,
    });

    previousHash = hash;
    prevValid = valid;
  }
  return result;
}

/**
 * Core blockchain simulator hook.
 *
 * - Each block's `previousHash` is the live hash of the block before it.
 * - When mined, a block stores its hash, the previous hash it committed to and
 *   a timestamp. The current hash is recalculated whenever data/nonce/previous
 *   hash changes, so it can be compared against the stored hash to detect
 *   tampering — the immutability insight at the heart of the page.
 */
export function useBlockchain(initialDifficulty = 2) {
  const [blocks, setBlocks] = useState<BlockInput[]>(DEFAULT_BLOCKS);
  const [chain, setChain] = useState<ChainBlock[]>([]);
  const [difficulty, setDifficulty] = useState(initialDifficulty);
  const [mining, setMining] = useState<MiningState | null>(null);
  const [verification, setVerification] = useState<VerificationEntry[] | null>(
    null
  );
  const [stats, setStats] = useState<SimStats>({
    miningAttempts: 0,
    blocksMined: 0,
    hashRate: 0,
    verificationTimeMs: 0,
  });

  // Refs let the async mining loop read the latest values without re-binding.
  const blocksRef = useRef<BlockInput[]>(blocks);
  const miningRef = useRef(false);

  useEffect(() => {
    blocksRef.current = blocks;
  }, [blocks]);

  // Re-derive the chain whenever inputs or difficulty change (but never mid-mine).
  // Any change also invalidates a stale verification report.
  useEffect(() => {
    if (miningRef.current) return;
    let cancelled = false;
    void computeChain(blocks, difficulty).then((result) => {
      if (!cancelled) setChain(result);
    });
    setVerification(null);
    return () => {
      cancelled = true;
    };
  }, [blocks, difficulty]);

  /** Edit a block's data; keeps the stored hash so tampering can be detected. */
  const setData = useCallback((index: number, data: string) => {
    setBlocks((prev) => prev.map((b, i) => (i === index ? { ...b, data } : b)));
  }, []);

  /** Proof-of-work: increment the nonce until the hash meets the difficulty. */
  const mine = useCallback(
    async (index: number) => {
      if (miningRef.current) return;
      miningRef.current = true;

      const prevHash =
        index === 0
          ? GENESIS_PREV_HASH
          : (await computeChain(blocksRef.current, difficulty))[index - 1]
              ?.hash ?? GENESIS_PREV_HASH;
      const data = blocksRef.current[index]?.data ?? "";

      // Repaint cadence: tighter for low difficulty so the animation is visible
      // but doesn't crawl at higher difficulties.
      const paintEvery = difficulty <= 2 ? 1 : 12;

      const start = performance.now();
      let nonce = 0;
      let usedAttempts = 0;
      let foundNonce: number | null = null;
      let foundHash = "";

      setMining({ index, nonce: 0, hash: "", attempts: 0 });

      for (let attempts = 1; attempts <= MAX_ATTEMPTS; attempts++, nonce++) {
        usedAttempts = attempts;
        const hash = await sha256(
          serializeBlock({ index, data, previousHash: prevHash, nonce })
        );
        const ok = meetsDifficulty(hash, difficulty);

        if (ok || attempts % paintEvery === 0) {
          setMining({ index, nonce, hash, attempts });
          await sleep(0); // yield so the nonce/hash visibly tick upward
        }

        if (ok) {
          foundNonce = nonce;
          foundHash = hash;
          break;
        }
      }

      const elapsed = performance.now() - start;
      miningRef.current = false;
      setMining(null);

      if (foundNonce !== null) {
        const committedNonce = foundNonce;
        const committedHash = foundHash;
        const committedPrev = prevHash;
        const minedAt = Date.now();
        setBlocks((prev) =>
          prev.map((b, i) =>
            i === index
              ? {
                  ...b,
                  nonce: committedNonce,
                  minedHash: committedHash,
                  minedPrevHash: committedPrev,
                  minedAt,
                }
              : b
          )
        );
        const rate =
          elapsed > 0 ? Math.round(usedAttempts / (elapsed / 1000)) : 0;
        setStats((s) => ({
          ...s,
          miningAttempts: s.miningAttempts + usedAttempts,
          blocksMined: s.blocksMined + 1,
          hashRate: rate,
        }));
      }
    },
    [difficulty]
  );

  /**
   * Verify every block in order with a real re-hash pass, measuring the time
   * taken and producing a per-block pass/fail report.
   */
  const verify = useCallback(async (): Promise<VerificationEntry[]> => {
    const start = performance.now();
    const result = await computeChain(blocksRef.current, difficulty);
    const elapsed = performance.now() - start;
    const entries: VerificationEntry[] = result.map((b) => ({
      index: b.index,
      valid: b.valid,
      reason: b.invalidReason,
    }));
    setVerification(entries);
    setStats((s) => ({ ...s, verificationTimeMs: elapsed }));
    return entries;
  }, [difficulty]);

  /** Append a new empty (unmined) block to the end of the chain. */
  const addBlock = useCallback(() => {
    setBlocks((prev) =>
      prev.length >= 5
        ? prev
        : [
            ...prev,
            {
              data: `Transaction #${prev.length + 1}`,
              nonce: 0,
              minedHash: null,
              minedPrevHash: null,
              minedAt: null,
            },
          ]
    );
  }, []);

  /** Reset the simulator to its initial two unmined blocks and clear stats. */
  const reset = useCallback(() => {
    setBlocks(DEFAULT_BLOCKS.map((b) => ({ ...b })));
    setDifficulty(initialDifficulty);
    setStats({
      miningAttempts: 0,
      blocksMined: 0,
      hashRate: 0,
      verificationTimeMs: 0,
    });
  }, [initialDifficulty]);

  return {
    chain,
    mining,
    difficulty,
    setDifficulty,
    setData,
    mine,
    verify,
    verification,
    stats,
    addBlock,
    reset,
    isMining: mining !== null,
  };
}
