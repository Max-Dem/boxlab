import type { Metadata } from "next";
import { StudioPage } from "@/components/studio/StudioPage";

export const metadata: Metadata = {
  title: "Студия — манифест и лаборатория",
  description:
    "Манифест BoxLab, интерактивная лаборатория формы с живыми ползунками скорости, искажения и цвета и бриф для проекта.",
};

export default function StudioRoute() {
  return <StudioPage />;
}
