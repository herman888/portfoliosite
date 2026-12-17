import type { Metadata } from "next";
import { fullName, site } from "../../site-content";

const title = `Optimizing UAV Autonomous Navigation | ${fullName}`;
const description =
  "MATLAB/Simulink co-simulation of a quadrotor with realistic dynamics and cascaded attitude control, plus gate-passage metrics and sweeps to tune controllers before flight.";
const image = "/simulation.png";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: `${site.url}/projects/optimizing-uav-navigation`,
    images: [{ url: image, width: 1200, height: 630, alt: "Optimizing UAV Autonomous Navigation" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default function OptimizingUavNavigationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
