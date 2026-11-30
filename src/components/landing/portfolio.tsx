import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe, FileText } from "lucide-react";
import { portfolioProjects } from "@/data/data";

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative border-t border-[#262038] bg-[#0e0c17] py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-3 inline-block rounded-full border border-[#32294d] bg-[#161224] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#c084fc]">
              Verified Client Work
            </span>
            <h2 className="font-display mb-2 text-4xl font-bold text-white md:text-5xl">
              Selected <span className="text-[#a855f7]">Works</span>
            </h2>
            <p className="text-base text-slate-300">
              Real production platforms engineered and delivered by Softilo.
            </p>
          </div>

          <div>
            <Link
              href="/portfolio"
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#7f0bed] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-[#6a05d5]"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Compact 3-Column Client Project Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#262038] bg-[#13111c] transition-all duration-300 hover:-translate-y-1 hover:border-[#7f0bed] hover:bg-[#191626]"
            >
              <div>
                {/* Compact Image Container */}
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="relative block h-48 w-full overflow-hidden bg-[#0b0912]"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.projectTitle}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#32294d] bg-[#13111c]/95 px-2.5 py-0.5 text-[10px] font-semibold text-[#c084fc]">
                      {project.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#32294d] bg-[#13111c]/95 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#a855f7]" />
                      {project.status}
                    </span>
                  </div>
                </Link>

                {/* Compact Card Body */}
                <div className="p-5">
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#c084fc]">
                    {project.brandTagline}
                  </p>
                  <Link href={`/portfolio/${project.slug}`}>
                    <h3 className="font-display mb-1.5 text-xl font-bold text-white transition-colors group-hover:text-[#c084fc]">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="text-xs leading-relaxed text-slate-300 line-clamp-2">
                    {project.projectTitle}
                  </p>
                </div>
              </div>

              {/* Bottom Bar: Live URL & Case Study Side-by-Side */}
              <div className="flex items-center justify-between gap-2.5 border-t border-[#262038] bg-[#13111c] px-5 py-3.5 transition-colors duration-300 group-hover:bg-[#191626]">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#7f0bed] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#6a05d5]"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>Live URL</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <Link
                  href={`/portfolio/${project.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#32294d] bg-[#1c172b] px-3.5 py-2 text-xs font-bold text-[#c084fc] transition-colors hover:border-[#7f0bed] hover:bg-[#7f0bed] hover:text-white"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
