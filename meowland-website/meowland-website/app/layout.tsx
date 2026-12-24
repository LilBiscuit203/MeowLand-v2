import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MeowLand — Find your people",
  description: "The official community server of Mew & Gxnai. Hang out, chat, level up and unlock exclusive cat roles.",
  openGraph: {
    title: "MeowLand — Find your people",
    description: "A chill, friendly and drama-free corner of the internet.",
    images: ["https://cdn.discordapp.com/icons/1207785583125209098/28b1b5e312dec08114dcbdd1a3f99f67.png?size=512"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
