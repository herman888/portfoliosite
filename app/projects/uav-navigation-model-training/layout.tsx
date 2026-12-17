import type { Metadata } from "next";
import { fullName, site } from "../../site-content";

const title = `UAV Navigation Model Training | ${fullName}`;
const description =
  "Collected flight data, built a Roboflow dataset, and trained/fine-tuned a YOLOv8 gate detector (PyTorch / Ultralytics) with OpenCV tooling for preprocessing and QA.";
const image = "/uav-gate-yolo-detection.jpg";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: `${site.url}/projects/uav-navigation-model-training`,
    images: [{ url: image, width: 1200, height: 630, alt: "UAV Navigation Model Training" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default function UavNavigationModelTrainingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
