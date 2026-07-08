"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { ContinueAsJosh } from "@/components/auth/ContinueAsJosh";
import { OnboardingPeople } from "@/components/auth/OnboardingPeople";

// Signup step 3 — people onboarding (PRD 5.0.4). "Finish setup" plays a brief
// memory-graph build animation, then lands in the app.
export default function SignupPeople() {
  const router = useRouter();
  const [building, setBuilding] = useState(false);

  const finish = () => {
    setBuilding(true);
    setTimeout(() => router.push("/app"), 1600);
  };

  return (
    <>
      <AuthShell
        title="Who are the important people in your life?"
        subtitle="Chiv learns fastest when it knows who matters."
        step={3}
      >
        <OnboardingPeople />

        <div className="mt-8 space-y-4">
          <Button variant="gold" size="full" onClick={finish}>
            Finish setup
          </Button>
          <ContinueAsJosh variant="subtle" />
        </div>
      </AuthShell>

      {/* Triumphant "building your memory graph" overlay */}
      <AnimatePresence>
        {building && (
          <motion.div
            className="fixed inset-0 z-50 mx-auto flex max-w-[430px] flex-col items-center justify-center bg-navy px-8 text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="h-14 w-14 rounded-full border-2 border-gold/30 border-t-gold"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
            />
            <p className="mt-6 text-lg font-semibold">Building your memory graph…</p>
            <p className="mt-2 text-sm text-white/60">
              Connecting the people and details that matter.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
