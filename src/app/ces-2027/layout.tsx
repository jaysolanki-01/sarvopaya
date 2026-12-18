import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ces-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sarvopaya × CES 2027 | Your Creative Partner for CES",
  description:
    "Sarvopaya is the creative and technology partner for ambitious brands at CES 2027. Brand films, AI campaigns, booth experiences, and demand generation.",
  robots: { index: false, follow: false },
};

export default function Ces2027Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={ibmPlexMono.variable}>{children}</div>;
}
