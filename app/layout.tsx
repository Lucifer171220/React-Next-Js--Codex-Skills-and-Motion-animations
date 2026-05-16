import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neon Velocity",
  description: "A premium autoplay gaming hero with neon HUD motion."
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
