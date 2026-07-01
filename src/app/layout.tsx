import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GameTrust | Secure Gaming Account Marketplace",
  description: "Escrow-protected marketplace for buying and selling gaming accounts safely."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
