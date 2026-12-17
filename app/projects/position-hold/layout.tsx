import type { Metadata } from "next";
import { fullName, site } from "../../site-content";

const title = `GNSS-Denied Position Hold | ${fullName}`;
const description =
  "Vision-only drone position hold with no GNSS, no GPU, and no training data — downward camera + direct ground-point alignment, running entirely on CPU. Built for the Red Team Hackathon Grand Final.";
const image = "/projects/position-hold/sitl-120m.jpg";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: `${site.url}/projects/position-hold`,
    images: [{ url: image, width: 1200, height: 630, alt: "GNSS-Denied Position Hold" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default function PositionHoldLayout({ children }: { children: React.ReactNode }) {
  return children;
}
