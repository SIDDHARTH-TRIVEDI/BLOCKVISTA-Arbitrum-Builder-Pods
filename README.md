# ⛓️ BLOCKVISTA

### Visualizing the Future of Web3

An interactive Web3 educational platform built for the **Arbitrum Builder Pods** program to simplify Ethereum, Arbitrum Layer 2, Blockchain Security, and Proof-of-Work through modern visualizations and hands-on simulations.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=for-the-badge&logo=framer&logoColor=white)

---

## 📖 About BLOCKVISTA

**BLOCKVISTA** is an interactive blockchain education platform designed to make complex Web3 concepts easy to understand through beautiful visualizations, animations, and real-world simulations.

Instead of simply reading blockchain theory, users can experience how Ethereum scales using Arbitrum Layer 2, understand blockchain architecture, explore live cryptocurrency markets, and interact with a fully functional SHA-256 blockchain simulator.

The project combines modern UI/UX with practical blockchain concepts to create an engaging educational experience for students, developers, and blockchain enthusiasts.

---

## ✨ Key Features

### 🏠 Interactive Landing Page
- Modern Web3-inspired interface
- Responsive glassmorphism design
- Beautiful animated backgrounds
- Layer 2 overview
- Ethereum scaling explanation
- Interactive architecture
- Timeline animations
- Scroll animations
- Premium micro-interactions

### 🧠 Blockchain Concepts
- Web2 vs Web3
- Ethereum vs Bitcoin
- Public Key vs Private Key
- Blockchain vs Traditional Database

### 📈 Live Crypto Dashboard
- Live cryptocurrency prices
- BTC
- ETH
- ARB
- SOL
- MATIC
- Market overview
- 24H price changes
- Market Cap
- Trading Volume
- Interactive charts
- Coin search
- Refresh functionality
- Loading skeletons
- Error handling

### ⛏️ Blockchain Simulator
- Mine blocks using SHA-256
- Generate real cryptographic hashes
- Modify block data
- Observe nonce changes
- Adjust mining difficulty
- Verify blockchain integrity
- Detect chain tampering
- Inspect hashes
- Learn Proof-of-Work
- Understand blockchain immutability

### ✅ Blockchain Verification
- Block Verification
- Stored Hash
- Generated Hash
- Previous Hash
- Verification Status
- Blockchain Report
- Integrity Score
- Mining Statistics

### 🔬 Hash Inspector
- Raw SHA-256 Input
- Generated Hash
- Leading Zero Count
- Difficulty Target
- Binary Representation
- Hash Length

---

## 📸 Screenshots

> Replace the filenames below with your actual screenshots if needed.

### Home Page
![Home Page](./public/screenshots/HOME.png)

### Why Ethereum Needed Layer 2
![Why Ethereum Needed Layer 2](./public/screenshots/WHY%20LAYER%202.png)

### Why Arbitrum
![Why Arbitrum](./public/screenshots/WHY%20ARBITRUM.png)

### How Arbitrum Works
![How Arbitrum Works](./public/screenshots/ARBITRUM%20WORKS.png)

### Architecture
![Architecture](./public/screenshots/ARCHITECTURE.png)

### Footer (For Every Page)
![Footer](./public/screenshots/START%20OR%20FOOTER.png)

### Blockchain Concepts
![Blockchain Concepts](./public/screenshots/CONCEPTS.png)
![Concepts Key Takeaway](./public/screenshots/CONCEPTS%20KEYTAKE%20AWAY.png)

### Live Crypto Dashboard
![Live Prices](./public/screenshots/LIVE%20PRICES.png)
![Currency](./public/screenshots/CURRENCY.png)
![Currency Graph](./public/screenshots/CUREENCY%20GRAPH.png)

### Blockchain Simulator
![Overview of Simulator](./public/screenshots/OVERVIEW%20OF%20SIMULATOR.png)
![Start Mine](./public/screenshots/START%20MINE.png)
![Mine Complete and Timings](./public/screenshots/MINE%20COMPLETE%20AND%20TIMINGS.png)

### Blockchain Verification
![Hash Verification](./public/screenshots/HASH%20VERIFICATION.png)

### Hash Inspector
![Hash Inspector for Blocks](./public/screenshots/HASH%20INSPECTOR%20FOR%20BLOCKS.png)
![Experienced Four Ideas](./public/screenshots/EXPERIENCED%20FOUR%20IDEAS.png)

---

## 💡 Why BLOCKVISTA?

Most blockchain resources explain concepts theoretically. **BLOCKVISTA** transforms learning into an interactive experience where users can learn visually, mine blocks, verify blockchain integrity, explore live cryptocurrency markets, understand Proof-of-Work, and experience Layer 2 scaling.

---

## 🛠 Technology Stack

| Category | Technologies |
| --- | --- |
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **Animation** | Framer Motion |
| **UI Components** | shadcn/ui-style components |
| **Icons** | Lucide React |
| **Charts** | Custom SVG Charts (interactive) |
| **API** | CoinGecko API |
| **Cryptography** | Web Crypto API (SHA-256) |

---

## 🗂️ Project Structure

```
blockvista/
├── app/                # Next.js App Router (pages + API routes)
├── components/         # Reusable UI + page sections
├── hooks/              # Custom React hooks
├── lib/                # Utilities, crypto (SHA-256), constants
├── services/           # CoinGecko API service layer
├── types/              # Shared TypeScript types
├── public/
│   └── screenshots/    # README screenshots
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## 🚀 Installation

```bash
# 1. Clone the repository
git clone https://github.com/SIDDHARTH-TRIVEDI/BLOCKVISTA-Arbitrum-Builder-Pods.git

# 2. Move into the project directory
cd BLOCKVISTA-Arbitrum-Builder-Pods

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev

# 5. Create a production build
npm run build
```

Open **http://localhost:3000** in your browser to view the app.

---

## ⛏️ Blockchain Simulator Workflow

```
Create Block
     |
     v
Generate SHA-256 Hash
     |
     v
Mine Using Nonce
     |
     v
Meet Difficulty Target
     |
     v
Store Hash
     |
     v
Verify Chain Integrity
     |
     v
Detect Tampering
     |
     v
Repair Blockchain
```

The simulator uses **real SHA-256 hashing** via the Web Crypto API. Each block is hashed over `index | data | previousHash | nonce`, so changing any field changes the hash. Mining brute-forces the nonce until the hash meets the difficulty target. Because every block stores the previous block's hash, editing an earlier block breaks the link for every block after it — demonstrating **immutability** in action.

---

## 🔮 Future Improvements

- MetaMask Wallet Integration
- Arbitrum Sepolia Testnet Support
- Smart Contract Playground
- NFT Explorer
- zk-Rollup Demonstration
- Multi-chain Support
- Gas Fee Estimator
- Transaction Explorer
- Blockchain Explorer API
- AI Learning Assistant

---

## 👤 Author

**Siddharth Trivedi**
Computer Engineering Student
LDRP Institute of Technology & Research (LDRP-ITR)

Built for **Arbitrum Builder Pods**

- GitHub: [https://github.com/SIDDHARTH-TRIVEDI](https://github.com/SIDDHARTH-TRIVEDI)
- LinkedIn: [https://www.linkedin.com/in/siddharth-trivedi-33177831b](https://www.linkedin.com/in/siddharth-trivedi-33177831b)

---

## 🙏 Acknowledgements

Special thanks to **LamprosDAO** for inspiring developers to learn and build on Layer 2 technologies.

---

## 📄 Copyright

© 2026 Siddharth Trivedi.
This project was developed for the Arbitrum Builder Pods program.
All Rights Reserved.

---

### BLOCKVISTA — Visualizing the Future of Web3

Built with ❤️ by Siddharth Trivedi
