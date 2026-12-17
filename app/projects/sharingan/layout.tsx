import type { Metadata } from "next";
import { fullName, site } from "../../site-content";

const title = `Sharingan | ${fullName}`;
const description =
  "A scout drone built to see through walls, fusing an onboard camera, mmWave radar, and thermal imaging into one live situational-awareness feed.";
const image = "/sharingan-fire.jpg";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: `${site.url}/projects/sharingan`,
    images: [{ url: image, width: 1200, height: 630, alt: "Sharingan" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default function SharinganLayout({ children }: { children: React.ReactNode }) {
  return children;
}
