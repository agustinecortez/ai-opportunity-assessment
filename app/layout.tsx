import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Opportunity Assessment | AugieAI Execute",
  description:
    "Identify your organization's biggest AI implementation bottleneck in under 5 minutes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
