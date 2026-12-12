import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Robert Kamau — Developer & Digital Builder",
  description: "Portfolio of Robert Kamau, a full stack developer in Nairobi building expressive, useful digital experiences.",
  openGraph: {
    title: "Robert Kamau — Developer & Digital Builder",
    description: "I make useful things for the web, with care for how they work and how they feel.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
