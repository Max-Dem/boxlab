import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, getNextProject, getProject } from "@/data/projects";
import { CaseStudy } from "@/components/case/CaseStudy";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

interface CasePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Кейс не найден" };

  return {
    title: `${project.title} — ${project.descriptor}`,
    description: `${project.summary} Концепт-кейс студии BoxLab: задача, решение, цифры и галерея фрагментов.`,
    openGraph: {
      title: `${project.title} — ${project.descriptor} | BoxLab`,
      description: project.summary,
    },
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return <CaseStudy project={project} nextProject={getNextProject(project.slug)} />;
}
