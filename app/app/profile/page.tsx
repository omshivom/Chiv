"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Calendar,
  Cloud,
  Check,
  ChevronRight,
  Download,
  ShieldCheck,
  HelpCircle,
  LogOut,
} from "lucide-react";
import { ScreenHeader } from "@/components/ScreenHeader";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Sheet } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";

const accountIcon: Record<string, typeof Mail> = {
  gmail: Mail,
  gcal: Calendar,
  outlook: Mail,
  icloud: Cloud,
};

export default function ProfilePage() {
  const router = useRouter();
  const [toggles, setToggles] = useState(
    Object.fromEntries(profile.notifications.map((n) => [n.id, n.enabled])),
  );
  const [sheetAccount, setSheetAccount] = useState<
    (typeof profile.connectedAccounts)[number] | null
  >(null);

  return (
    <div className="pb-8">
      <ScreenHeader title="Profile" />

      {/* Account header */}
      <div className="mt-4 flex items-center gap-4 px-5">
        <Avatar initials={profile.initials} color={profile.avatarColor} size={64} />
        <div>
          <h2 className="text-xl font-bold text-navy">{profile.name}</h2>
          <p className="text-sm text-muted">{profile.email}</p>
          <p className="text-xs text-muted">Member since {profile.memberSince}</p>
        </div>
      </div>

      <div className="mt-6 space-y-6 px-5">
        {/* Connected accounts */}
        <Section title="Connected accounts">
          <Card className="divide-y divide-border p-0">
            {profile.connectedAccounts.map((acc) => {
              const Icon = accountIcon[acc.id] ?? Mail;
              return (
                <button
                  key={acc.id}
                  disabled={!acc.connected}
                  onClick={() => acc.connected && setSheetAccount(acc)}
                  className="flex w-full items-center gap-3 px-4 py-3.5 text-left disabled:opacity-100"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/[0.04] text-navy">
                    <Icon size={18} />
                  </span>
                  <span className="flex-1 font-medium text-navy">{acc.name}</span>
                  {acc.connected ? (
                    <span className="flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
                      <Check size={12} /> Connected
                    </span>
                  ) : (
                    <span className="rounded-full bg-black/[0.05] px-2.5 py-1 text-xs font-medium text-muted">
                      Not connected
                    </span>
                  )}
                </button>
              );
            })}
          </Card>
        </Section>

        {/* Notifications */}
        <Section title="Notifications">
          <Card className="divide-y divide-border p-0">
            {profile.notifications.map((n) => (
              <div key={n.id} className="flex items-center justify-between px-4 py-3.5">
                <span className="font-medium text-navy">{n.label}</span>
                <Toggle
                  on={toggles[n.id]}
                  onClick={() =>
                    setToggles((t) => ({ ...t, [n.id]: !t[n.id] }))
                  }
                />
              </div>
            ))}
          </Card>
        </Section>

        {/* Subscription — the pricing anchor (PRD 5.6). Made to stand out. */}
        <Section title="Subscription">
          <div className="rounded-2xl border border-gold/40 bg-gradient-to-br from-gold/10 to-transparent p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-lg font-bold text-navy">
                  {profile.subscription.plan}
                </p>
                <p className="mt-0.5 text-2xl font-bold text-navy">
                  {profile.subscription.price}
                </p>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
                <Check size={12} /> {profile.subscription.status}
              </span>
            </div>
            <button className="mt-4 text-sm font-semibold text-gold">
              Manage plan
            </button>
          </div>
        </Section>

        {/* Account */}
        <Section title="Account">
          <Card className="divide-y divide-border p-0">
            <AccountRow icon={Download} label="Export my data" />
            <AccountRow icon={ShieldCheck} label="Privacy & security" />
            <AccountRow icon={HelpCircle} label="Help" />
            <button
              onClick={() => router.push("/login")}
              className="flex w-full items-center gap-3 px-4 py-3.5 text-left"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-red-500">
                <LogOut size={18} />
              </span>
              <span className="flex-1 font-medium text-red-500">Sign out</span>
            </button>
          </Card>
        </Section>
      </div>

      {/* Connected account detail sheet */}
      <Sheet
        open={!!sheetAccount}
        onOpenChange={(o) => !o && setSheetAccount(null)}
        title={sheetAccount?.name}
      >
        {sheetAccount && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-success">
              <Check size={16} /> Connected · Last synced {sheetAccount.lastSynced}
            </div>
            <Button variant="outline" size="full">
              Disconnect
            </Button>
          </div>
        )}
      </Sheet>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
        {title}
      </h2>
      {children}
    </section>
  );
}

function AccountRow({ icon: Icon, label }: { icon: typeof Download; label: string }) {
  return (
    <button className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/[0.04] text-navy">
        <Icon size={18} />
      </span>
      <span className="flex-1 font-medium text-navy">{label}</span>
      <ChevronRight size={18} className="text-muted" />
    </button>
  );
}

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex h-6 w-11 items-center rounded-full px-0.5 transition-colors",
        on ? "bg-success" : "bg-border",
      )}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className={cn(
          "h-5 w-5 rounded-full bg-white shadow-sm",
          on ? "ml-auto" : "",
        )}
      />
    </button>
  );
}
