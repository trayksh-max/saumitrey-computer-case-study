import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Saumitrey Computer | Honest Computer Doctor in Nehru Place",
  description:
    "Calm, transparent computer and laptop repair in Nehru Place, Delhi. Diagnosis first, clear pricing before repair, and WhatsApp updates.",
  metadataBase: new URL("https://saumitreycomputer.com")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
