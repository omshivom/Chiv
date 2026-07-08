import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chiv AI",
  description: "Your personal chief of staff.",
};

// Mobile-first: lock the viewport to the device width (iPhone 15 Pro target).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0A1628",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans">
        {/*
          On a phone this fills the screen. On desktop (dev preview only) it
          centers a phone-width column so the demo still reads correctly —
          we are not building desktop layouts, just keeping the preview sane.
        */}
        <div className="mx-auto min-h-screen w-full max-w-[430px] bg-background shadow-sm">
          {children}
        </div>
      </body>
    </html>
  );
}
