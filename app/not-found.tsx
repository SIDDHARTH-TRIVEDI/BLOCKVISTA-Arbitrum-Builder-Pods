import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Compass } from "lucide-react";

/** Custom, on-brand 404 page. */
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-[7rem] font-black leading-none text-gradient sm:text-[10rem]">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
        This block doesn’t exist on the chain
      </h1>
      <p className="mt-3 max-w-md text-slate-400">
        The page you’re looking for was never mined. Let’s get you back to a
        valid state.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/">
          <Button size="lg">
            <Home className="h-4 w-4" />
            Back home
          </Button>
        </Link>
        <Link href="/simulator">
          <Button size="lg" variant="secondary">
            <Compass className="h-4 w-4" />
            Explore the simulator
          </Button>
        </Link>
      </div>
    </main>
  );
}
