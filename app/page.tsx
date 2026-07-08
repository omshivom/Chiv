import Link from "next/link";
import { ContinueAsJosh } from "@/components/auth/ContinueAsJosh";

// Landing / marketing splash (PRD 5.0.1). Deep navy, gold gradient wash at top.
export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-navy px-6 pb-10 pt-20 text-white">
      {/* Subtle gold gradient wash at the top edge */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, rgba(212,165,116,0.35) 0%, rgba(212,165,116,0) 70%)",
        }}
      />

      <div className="relative flex flex-1 flex-col items-center">
        {/* Wordmark centered high */}
        <div className="mt-10 text-center">
          <h1 className="text-5xl font-bold tracking-tight">Chiv</h1>
          <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-gold" />
        </div>

        <p className="mt-8 text-center text-xl font-semibold">
          Your personal chief of staff.
        </p>
        <p className="mt-4 max-w-xs text-center leading-relaxed text-white/70">
          Chiv remembers the people, dates, and details that matter — so you
          don&apos;t have to.
        </p>
      </div>

      {/* CTAs pinned toward the bottom */}
      <div className="relative flex flex-col items-center gap-4">
        <Link
          href="/signup"
          className="w-full rounded-xl bg-gold py-3.5 text-center text-sm font-semibold text-navy transition-all active:scale-[0.98]"
        >
          Get started
        </Link>
        <Link
          href="/login"
          className="text-sm text-white/70 transition-colors hover:text-white"
        >
          Already have an account?{" "}
          <span className="font-semibold text-white">Sign in</span>
        </Link>

        <div className="mt-4 border-t border-white/10 pt-4">
          <ContinueAsJosh variant="subtle" className="text-white/50 hover:text-white" />
        </div>
      </div>
    </div>
  );
}
