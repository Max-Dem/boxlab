import type { Metadata } from "next";
import { WorkArchive } from "@/components/work/WorkArchive";

export const metadata: Metadata = {
  title: "Работы — архив кейсов",
  description:
    "Пять концепт-кейсов BoxLab: VOLNA, RUTA, СЕВЕР, MERA и ТИШЬ. Фильтр по дисциплинам, сетка с shader-волной и индексный список с превью.",
};

export default function WorkPage() {
  return <WorkArchive />;
}
