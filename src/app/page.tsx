import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: { absolute: "BoxLab — дизайн- и 3D-студия" },
  description:
    "BoxLab — концепт-студия дизайна и 3D. Живая WebGL-сцена на процедурных шейдерах, кейсы, шоукейс и лаборатория интерактивной формы.",
};

export default function Page() {
  return <HomePage />;
}
