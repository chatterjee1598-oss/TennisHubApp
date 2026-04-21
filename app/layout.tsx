import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Frisco Tennis Hub",
  description:
    "Community platform for Frisco ISD high school tennis players to share UTRs, tips, and content.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
