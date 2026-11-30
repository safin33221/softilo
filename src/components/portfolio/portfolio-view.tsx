"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Globe,
  FileText,
} from "lucide-react";
import { ProjectItem } from "@/data/data";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";

interface PortfolioViewProps {
  projects: ProjectItem[];
}

export function PortfolioView({ projects }: PortfolioViewProps) {
  return (
    <div className="relative min-h-screen bg-[#0b0912] text-white overflow-x-clip selection:bg-[#7f0bed] selection:text-white">
      <Navbar />

      <main className="relative z-10 pt-32 pb-24">
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-6 pb-12">
          <div className="border-b border-[#262038] pb-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#32294d] bg-[#161224] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#c084fc]">
              <Award className="h-3.5 w-3.5 text-[#a855f7]" />
              <span>Verified Client Deployments • Built by Softilo</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-3">
              Production Client <span className="text-[#a855f7]">Case Studies</span>
            </h1>

            <p className="max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
              Explore real-world web applications, booking engines, and live client portals engineered and deployed by Softilo.
            </p>
          </div>
        </section>

        {/* Compact 3-Column Client Project Cards */}
        <section className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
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

                  {/* Compact Card Content */}
                  <div className="p-5">
                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#c084fc]">
                      {project.brandTagline}
                    </p>
                    <Link href={`/portfolio/${project.slug}`}>
                      <h2 className="font-display mb-1.5 text-xl font-bold text-white transition-colors group-hover:text-[#c084fc]">
                        {project.title}
                      </h2>
                    </Link>
                    <p className="text-xs leading-relaxed text-slate-300 line-clamp-2 mb-4">
                      {project.projectTitle}
                    </p>

                    {/* Compact 2-Metric Preview */}
                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#262038]">
                      {project.results.slice(0, 2).map((res) => (
                        <div
                          key={res.label}
                          className="rounded-xl border border-[#32294d] bg-[#1c172b] px-2.5 py-2 text-center"
                        >
                          <span className="block font-display text-sm font-bold text-[#c084fc]">
                            {res.metric}
                          </span>
                          <span className="block text-[10px] text-slate-300 truncate">
                            {res.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Bottom Actions: Live URL & Case Study Page Link Side-by-Side */}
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
        </section>

        {/* Bottom CTA Banner */}
        <section className="mx-auto max-w-7xl px-6 pt-20">
          <div className="relative overflow-hidden rounded-3xl border border-[#262038] bg-[#13111c] p-8 sm:p-12 text-center">
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-white mb-3">
                Ready to Launch Your <span className="text-[#a855f7]">Next Platform?</span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mb-6 leading-relaxed">
                From travel agency portals with 24/7 live file trackers to custom booking platforms and enterprise ERP—Softilo engineers production systems that convert.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#7f0bed] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#6a05d5]"
              >
                <span>Start Your Project With Softilo</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
