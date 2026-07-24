import AnimatedFooter from "@/components/ui/animated-footer";

const links = [
  { label: "Email", href: "mailto:alfizamriza3@gmail.com" },
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "https://linkedin.com/in/alfi-zamriza-4bab62191" },
  { label: "Github", href: "https://github.com/alfizamriza" },
  { label: "Whatsapp", href: "#" },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="chapter items-start bg-gradient-to-br from-[#ff7a1a] via-[#c94709] to-[#080808] px-6 py-24 text-paper md:px-16"
    >
      <span className="font-body text-xs uppercase tracking-[0.3em] text-paper/60">
        05 — Let&apos;s Talk
      </span>

      <div className="mt-8 h-[420px] w-full overflow-hidden border-y border-paper/15 md:mt-10 md:h-[520px]">
        <AnimatedFooter
          headingLines={["Let's Build", "Something Amazing"]}
          leftImage="/portrait-placeholder.svg"
          rightImage="/projects/trj-placeholder.svg"
          background="#080808"
          textColor="#fffaf2"
          charColor="#a94713"
          hoverColor="#ff7a1a"
          hoverCharColor="#080808"
          columns={56}
          cellSize={15}
          fontSize={13}
          className="h-full"
        />
      </div>

      <nav className="mt-16 flex flex-wrap gap-x-10 gap-y-4">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            data-cursor="Let's talk"
            className="font-body text-sm uppercase tracking-widest text-paper/80 underline-offset-4 hover:text-paper hover:underline"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <p className="mt-20 font-body text-xs text-paper/50">
        © {new Date().getFullYear()} Alfi Zamriza
      </p>
    </section>
  );
}
