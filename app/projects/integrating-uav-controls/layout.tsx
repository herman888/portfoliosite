import type { Metadata } from "next";
import { fullName, site } from "../../site-content";

const title = `Integrating UAV Controls into Navigation | ${fullName}`;
const description =
  "Deployed trained vision models on the drone with ROS so navigation used live gate detections, with timestamped topics, bounded queues, and flight logs for latency checks.";
const image = "/droneracing.jpg";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: `${site.url}/projects/integrating-uav-controls`,
    images: [{ url: image, width: 1200, height: 630, alt: "Integrating UAV Controls into Navigation" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default function IntegratingUavControlsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
