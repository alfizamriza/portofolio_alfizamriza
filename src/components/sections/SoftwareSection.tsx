"use client";

import { useRef } from "react";
import Image from "next/image";
import FloatingGeometry from "@/components/three/FloatingGeometry";

type Project = {
  title: string;
  stack: string[];
  href: string;
  image: string;
};

const projects: Project[] = [
  {
    title: "SEHATI",
    stack: ["Next.js", "NestJS", "Supabase"],
    href: "#",
    image: "/projects/sehati-placeholder.svg",
  },
  {
    title: "TRJ Barbershop",
    stack: ["Next.js", "Framer Motion", "GSAP"],
    href: "#",
    image: "/projects/trj-placeholder.svg",
  },
  {
    title: "Naive Bayes Credit Prediction",
    stack: ["Laravel", "PHP", "MySQL"],
    href: "#",
    image: "/projects/credit-placeholder.svg",
  },
];

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  return (
    <a
      ref={cardRef}
      href={project.href}
      data-cursor="Open"
      className="glass-panel-dark group relative mb-3 block overflow-hidden rounded-[2px] px-5 py-10 md:px-8 md:py-14"
    >
      <div className="flex items-end justify-between gap-6">
        <div>
          <h3 className="display-type text-[9vw] leading-none text-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 md:text-[4vw]">
            {project.title}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-3 font-body text-xs uppercase tracking-wide text-paper/50">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <span className="hidden shrink-0 font-body text-xs uppercase tracking-widest text-paper/60 md:block">
          View Project →
        </span>
      </div>

      {/* Reveal image — clipped, slides up on hover instead of a plain fade,
          so it reads as "the project surfacing" rather than a tooltip. */}
      <div className="pointer-events-none absolute right-0 top-1/2 hidden h-56 w-80 -translate-y-1/2 translate-y-8 overflow-hidden opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 md:block">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          className="object-cover"
        />
      </div>
    </a>
  );
}

export default function SoftwareSection() {
  return (
    <section
      id="software"
      className="chapter relative overflow-hidden bg-gradient-to-br from-[#080808] via-[#101010] to-[#261005] px-6 py-24 text-paper md:px-16"
    >
      <FloatingGeometry className="pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10">
        <span className="font-body text-xs uppercase tracking-[0.3em] text-paper/50">
          01 — Build. Design. Deploy.
        </span>
        <h2 className="display-type mt-4 text-[13vw] md:text-[7vw]">
          Software
          <br />
          Engineer
        </h2>
      </div>

      <div className="relative z-10 mt-16">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
}
