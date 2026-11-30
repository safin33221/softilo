import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProjects, getProjectBySlug } from "@/data/data";
import { ProjectCaseStudyView } from "@/components/portfolio/project-case-study-view";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://softilo.io";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Case Study Not Found",
      description: "The requested client case study could not be found.",
    };
  }

  const canonicalPath = `/portfolio/${project.slug}`;

  return {
    title: `${project.title} — ${project.projectTitle} | Case Study`,
    description: project.shortDesc,
    keywords: [
      project.title,
      project.projectTitle,
      "Softilo Case Study",
      "Built by Softilo",
      ...project.servicesProvided,
      ...project.tags,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${project.title} — ${project.projectTitle} | Softilo Case Study`,
      description: project.shortDesc,
      url: canonicalPath,
      type: "article",
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: `${project.title} Case Study by Softilo`,
        },
      ],
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = getAllProjects().filter((p) => p.slug !== project.slug);

  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${SITE_URL}/portfolio/${project.slug}#casestudy`,
    name: `${project.title} — ${project.projectTitle}`,
    headline: project.projectTitle,
    description: project.shortDesc,
    url: `${SITE_URL}/portfolio/${project.slug}`,
    image: project.image,
    datePublished: `${project.year}-01-01`,
    creator: {
      "@type": "Organization",
      name: "Softilo",
      url: SITE_URL,
    },
    about: {
      "@type": "Organization",
      name: project.client,
      url: project.liveUrl,
      address: project.location,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />
      <ProjectCaseStudyView project={project} otherProjects={otherProjects} />
    </>
  );
}
