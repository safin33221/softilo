"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Building,
  Calendar,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Tag,
  TrendingUp,
} from "lucide-react";
import { ProjectItem } from "@/data/data";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";

interface ProjectCaseStudyViewProps {
  project: ProjectItem;
  otherProjects: ProjectItem[];
}

export function ProjectCaseStudyView({
  project,
  otherProjects,
}: ProjectCaseStudyViewProps) {
  return (
    <div className="relative min-h-screen bg-[#0b0912] text-white overflow-x-clip selection:bg-[#7f0bed] selection:text-white">
      <Navbar />

      <main className="relative z-10 pt-28 pb-24">
        {/* Breadcrumb */}
        <div className="mx-auto max-w-7xl px-6 py-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-400"
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-[#a855f7]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Case Studies</span>
            </Link>
            <span>/</span>
            <span className="text-[#c084fc] font-semibold">{project.title}</span>
          </nav>
        </div>

        {/* Hero Overview */}
        <section className="mx-auto max-w-7xl px-6 pt-4 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 Cols: Client & Project Info */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[#32294d] bg-[#161224] px-3.5 py-1 text-xs font-bold text-[#c084fc]">
                  {project.id}
                </span>
                <span className="rounded-full border border-[#32294d] bg-[#1c172b] px-3.5 py-1 text-xs font-semibold text-slate-200">
                  {project.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#32294d] bg-[#161224] px-3.5 py-1 text-xs font-semibold text-[#c084fc]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#a855f7]" />
                  {project.status} ({project.year})
                </span>
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-[#c084fc] mb-1">
                {project.brandTagline}
              </p>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-3">
                {project.title}
              </h1>

              <h2 className="text-lg sm:text-2xl font-semibold text-[#a855f7] mb-5">
                {project.projectTitle}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
                {project.shortDesc}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#7f0bed] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#6a05d5]"
                >
                  <Globe className="h-4 w-4" />
                  <span>Visit Live Website</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#32294d] bg-[#1c172b] px-6 py-3.5 text-sm font-semibold text-[#c084fc] transition-colors hover:border-[#7f0bed] hover:bg-[#7f0bed] hover:text-white"
                >
                  <span>Build a Similar Platform</span>
                </Link>
              </div>

              {/* 4 Key Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.results.map((res) => (
                  <div
                    key={res.label}
                    className="rounded-2xl border border-[#262038] bg-[#13111c] p-4 text-center"
                  >
                    <div className="font-display text-2xl font-extrabold text-[#a855f7]">
                      {res.metric}
                    </div>
                    <div className="text-xs text-slate-300 mt-1">{res.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: Showcase Image & Verified Client Info Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-2xl border border-[#262038] bg-[#13111c]">
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.projectTitle}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>

              {/* Verified Client Details Box */}
              <div className="rounded-2xl border border-[#262038] bg-[#13111c] p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#262038] pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#c084fc]">
                    Verified Client Profile
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300">
                    <ShieldCheck className="h-4 w-4 text-[#a855f7]" />
                    Built by {project.builtBy}
                  </span>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                  <div className="flex items-start gap-3">
                    <Building className="mt-0.5 h-4 w-4 shrink-0 text-[#a855f7]" />
                    <div>
                      <div className="text-[11px] text-slate-400">Client &amp; Industry</div>
                      <div className="font-semibold text-white">
                        {project.client} • {project.industry}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#a855f7]" />
                    <div>
                      <div className="text-[11px] text-slate-400">Office Location</div>
                      <div className="font-medium text-slate-200">{project.location}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#a855f7]" />
                    <div>
                      <div className="text-[11px] text-slate-400">Direct Phone</div>
                      <div className="font-medium text-slate-200">{project.contact.phone}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#a855f7]" />
                    <div>
                      <div className="text-[11px] text-slate-400">Official Email</div>
                      <div className="font-medium text-slate-200">{project.contact.email}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#a855f7]" />
                    <div>
                      <div className="text-[11px] text-slate-400">Operating Hours</div>
                      <div className="font-medium text-slate-200">{project.contact.hours}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#a855f7]" />
                    <div>
                      <div className="text-[11px] text-slate-400">Delivered Year</div>
                      <div className="font-medium text-slate-200">{project.year}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Challenge, Solution & Services Delivered */}
        <section className="mx-auto max-w-7xl px-6 py-12 border-t border-[#262038]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Challenge & Solution */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl border border-[#262038] bg-[#13111c] p-6 sm:p-8">
                <span className="text-xs font-bold uppercase tracking-wider text-[#c084fc] block mb-2">
                  01 // Client Requirement &amp; Challenge
                </span>
                <h3 className="font-display text-xl font-bold text-white mb-3">
                  The Operational Challenge
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="rounded-2xl border border-[#262038] bg-[#13111c] p-6 sm:p-8">
                <span className="text-xs font-bold uppercase tracking-wider text-[#c084fc] block mb-2">
                  02 // Softilo Architecture &amp; Execution
                </span>
                <h3 className="font-display text-xl font-bold text-white mb-3">
                  The Engineered Solution
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Services Provided Checklist & Tech Tags */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#262038] bg-[#13111c] p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-5">
                  <TrendingUp className="h-5 w-5 text-[#a855f7]" />
                  <h3 className="font-display text-xl font-bold text-white">
                    Services &amp; Modules Delivered
                  </h3>
                </div>

                <ul className="space-y-3.5">
                  {project.servicesProvided.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-[#262038] bg-[#0b0912] p-3.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#a855f7]" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Tags */}
                <div className="mt-6 pt-6 border-t border-[#262038]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c084fc] mb-3">
                    <Tag className="h-3.5 w-3.5" />
                    <span>Platform Capabilities &amp; Stack</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#32294d] bg-[#1c172b] px-3 py-1 text-xs font-medium text-[#c084fc]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Other Client Case Studies */}
        {otherProjects.length > 0 && (
          <section className="mx-auto max-w-7xl px-6 pt-12 border-t border-[#262038]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-2xl font-bold text-white">
                More Verified <span className="text-[#a855f7]">Case Studies</span>
              </h3>
              <Link
                href="/portfolio"
                className="text-xs font-semibold text-[#c084fc] hover:underline"
              >
                View All Projects
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((other) => (
                <article
                  key={other.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#262038] bg-[#13111c] p-5 transition-all hover:border-[#7f0bed]"
                >
                  <div>
                    <span className="text-[11px] font-semibold text-[#c084fc]">
                      {other.categoryLabel}
                    </span>
                    <h4 className="font-display text-lg font-bold text-white mt-1 mb-1.5">
                      {other.title}
                    </h4>
                    <p className="text-xs text-slate-300 line-clamp-2 mb-4">
                      {other.projectTitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-3 border-t border-[#262038]">
                    <a
                      href={other.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#7f0bed] px-3 py-2 text-xs font-bold text-white hover:bg-[#6a05d5]"
                    >
                      <span>Live URL</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <Link
                      href={`/portfolio/${other.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-[#32294d] bg-[#1c172b] px-3 py-2 text-xs font-bold text-[#c084fc] hover:bg-[#7f0bed] hover:text-white"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
