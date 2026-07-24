import WhoOrbitSystem from "./WhoOrbitSystem";

const timeline = [
  { year: "2022", label: "Started Informatics" },
  { year: "2023", label: "Freelance Designer" },
  { year: "2024", label: "Frontend Developer" },
  { year: "2025", label: "Creative Agency" },
  { year: "Now", label: "Software Engineer" },
];

const skills = [
  "Next.js",
  "Tailwind",
  "Laravel",
  "React",
  "Node",
  "Supabase",
  "Figma",
  "Adobe After Effects",
  "Adobe Premiere",
  "Adobe Photoshop",
  "CapCut",
  "Adobe Illustrator",
  "Davinci Resolve",
  "Vmix",
  "OBS Studio",
];

export default function ExperienceSection() {
  return (
    <section id="about" className="chapter bg-gradient-to-br from-[#090909] via-[#111111] to-[#241005] px-6 py-24 text-paper md:px-16">
      <span className="font-body text-xs uppercase tracking-[0.3em] text-paper/60">
        04 — Who Am I
      </span>
      <h2 className="display-type mt-4 text-[13vw] md:text-[6vw]">
        Who
        <br />
        Am I
      </h2>

      <WhoOrbitSystem />

      <ol className="mt-16 flex flex-col">
        {timeline.map((step, i) => (
          <li
            key={step.year}
            className="glass-panel mb-2 flex items-baseline gap-6 px-5 py-6 first:border-t md:px-7"
          >
            <span className="font-body text-sm text-paper/50">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="font-body text-sm text-paper/50">{step.year}</span>
            <span className="display-type text-[6vw] leading-none md:text-[2.6vw]">
              {step.label}
            </span>
          </li>
        ))}
      </ol>

      {/* Skills marquee — CSS-only infinite scroll, duplicated list so the
          loop is seamless without JS measuring widths at runtime. */}
      <div className="group mt-20 overflow-hidden">
        <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10 group-hover:[animation-play-state:paused]">
          {[...skills, ...skills].map((skill, i) => (
            <span
              key={i}
              className="display-type shrink-0 text-[6vw] text-paper/20 md:text-[2.4vw]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
