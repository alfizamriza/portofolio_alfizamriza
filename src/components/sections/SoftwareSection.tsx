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
    href: "https://sehati-frontend.vercel.app/auth",
    image: "/projects/sehati-placeholder.svg",
  },
  {
    title: "TRJ Barbershop",
    stack: ["Next.js", "Framer Motion", "GSAP"],
    href: "https://trj-barbershop.vercel.app/",
    image: "/projects/trj-placeholder.svg",
  },
  {
    title: "Sistem Manajemen Magang PLN UID Aceh",
    stack: ["Laravel", "PHP", "MySQL"],
    href: "https://github.com/alfizamriza/Sistem-Magang-PLN-UID-ACEH.git",
    image: "/projects/credit-placeholder.svg",
  },
  {
    title: "Voice Chatbot UAS – STT, Gemini LLM, TTS Integration",
    stack: ["Python"],
    href: "https://github.com/alfizamriza/2208107010080_AlfiZamriza_UAS_NLP.git",
    image: "/projects/academic-placeholder.svg",
  },
  {
    title: "E-Gampong - Sistem Surat Desa",
    stack: ["PHP", "HTML", "CSS", "JavaScript", "MySQL"],
    href: "https://github.com/alfizamriza/E_Gampong.git",
    image: "/projects/gampong-placeholder.svg",
  },
];

/** Kartu besar / hero — dipakai untuk project pertama */
function FeaturedCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      data-cursor="Open"
      className="glass-panel-dark group relative col-span-12 block overflow-hidden rounded-[2px] md:col-span-7"
    >
      <div className="relative h-64 w-full overflow-hidden md:h-80">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          className="object-cover opacity-70 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      </div>

      <div className="relative z-10 -mt-16 px-6 pb-8 md:px-8 md:pb-10">
        <span className="font-body text-xs uppercase tracking-[0.3em] text-paper/50">
          Featured
        </span>
        <h3 className="display-type mt-2 text-[10vw] leading-none text-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 md:text-[3.4vw]">
          {project.title}
        </h3>
        <div className="mt-4 flex items-center justify-between gap-6">
          <ul className="flex flex-wrap gap-3 font-body text-xs uppercase tracking-wide text-paper/50">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <span className="hidden shrink-0 font-body text-xs uppercase tracking-widest text-paper/60 md:block">
            View Project →
          </span>
        </div>
      </div>
    </a>
  );
}

/** Kartu standar untuk sisa project, dengan offset & arah reveal yang bisa diatur */
function ProjectCard({
  project,
  span,
  offset,
  revealFrom,
}: {
  project: Project;
  span: string;
  offset: string;
  revealFrom: "left" | "right";
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  return (
    <a
      ref={cardRef}
      href={project.href}
      data-cursor="Open"
      className={`glass-panel-dark group relative block overflow-hidden rounded-[2px] px-5 py-8 md:px-7 md:py-10 ${span} ${offset}`}
    >
      <div className="flex flex-col gap-4">
        <h3 className="display-type text-[8vw] leading-none text-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:text-[2.4vw]">
          {project.title}
        </h3>
        <ul className="flex flex-wrap gap-3 font-body text-xs uppercase tracking-wide text-paper/50">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <span className="font-body text-xs uppercase tracking-widest text-paper/60">
          View Project →
        </span>
      </div>

      {/* Reveal image, arah beda-beda supaya iramanya tidak seragam */}
      <div
        className={`pointer-events-none absolute top-1/2 hidden h-40 w-56 -translate-y-1/2 translate-y-8 overflow-hidden opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 md:block ${revealFrom === "right" ? "right-4" : "left-4"
          }`}
      >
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
  const [first, ...rest] = projects;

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

      {/* Grid asimetris + staggered offset, terinspirasi dari kolom-kolom grid referensi */}
      <div className="relative z-10 mt-16 grid grid-cols-12 gap-4 md:gap-6">
        <FeaturedCard project={first} />

        {/* Kolom kanan atas: card pendek, sejajar bagian atas hero */}
        <ProjectCard
          project={rest[0]}
          span="col-span-12 md:col-span-5"
          offset=""
          revealFrom="right"
        />

        {/* Baris bawah: 3 card dengan lebar & offset vertikal berbeda */}
        <ProjectCard
          project={rest[1]}
          span="col-span-12 md:col-span-4"
          offset="md:mt-10"
          revealFrom="left"
        />
        <ProjectCard
          project={rest[2]}
          span="col-span-12 md:col-span-4"
          offset=""
          revealFrom="right"
        />
        <ProjectCard
          project={rest[3]}
          span="col-span-12 md:col-span-4"
          offset="md:mt-16"
          revealFrom="left"
        />
      </div>
    </section>
  );
}