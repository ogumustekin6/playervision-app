import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlayerVision | Football Scouting Platform",
  description: "Create your football profile and get discovered by clubs and scouts.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
