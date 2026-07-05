import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import apexHero from "@/assets/apex-hero.png";
import workAtlas from "@/assets/work-atlas.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Karan Saxena — UI/UX & Graphic Design" },
      { name: "description", content: "Work, skills, and contact for Karan Saxena — a graphic and web design student based in Chandigarh, India." },
      { property: "og:title", content: "Karan Saxena — UI/UX & Graphic Design" },
      { property: "og:description", content: "Work, skills, and contact for Karan Saxena — a graphic and web design student based in Chandigarh, India." },
    ],
  }),
  component: Index,
});

const projects = [
  {
    no: "01",
    year: "2025",
    client: "APEX · Fintech Landing Page",
    title: "My first UI design exploration.",
    tags: ["UI Exploration", "Figma", "Landing Page"],
    blurb:
      "A self-initiated UI design exploration created in Figma to practice modern landing page design — layout, spacing, typography, visual hierarchy, and reusable component thinking.",
    image: apexHero,
    href: "/work/apex" as const,
  },
  {
    no: "02",
    year: "2025",
    client: "Nuance · Campus Debate Platform",
    title: "Both sides of every campus debate.",
    tags: ["Case Study", "UX Research", "IA", "Prototyping"],
    blurb:
      "A mobile-first web platform helping students understand multiple perspectives on campus debates — UX research, IA, user flows, wireframes, hi-fi UI, and an interactive prototype.",
    image: workAtlas,
    href: "/work/nuance" as const,
  },
  {
    no: "03",
    year: "2025",
    client: "Coming Soon",
    title: "New project in progress.",
    tags: [],
    blurb: "A new project is currently in development. Check back soon for updates.",
  },
];

const skills = [
  { group: "Design & Prototyping", items: "Figma · Framer" },
  { group: "Graphic & Visual", items: "Photoshop · Illustrator · Canva" },
  { group: "Video & Motion", items: "CapCut · Premiere Pro (basic)" },
  { group: "Productivity", items: "MS Word · Excel · PowerPoint" },
  { group: "Practice", items: "Social media · Photography · Branding" },
];

const skillCards = [
  {
    n: "01.",
    title: "UI Design",
    body:
      "Clean, considered interfaces with strong hierarchy, typography, and spacing. Every screen designed to quietly help the person using it.",
  },
  {
    n: "02.",
    title: "UX Design",
    body:
      "End-to-end UX process — from problem framing to flows and hi-fi prototypes. Practiced through Lloyds Banking Group's advanced UX job simulation.",
  },
  {
    n: "03.",
    title: "Wireframing",
    body:
      "Low- and mid-fidelity wireframes to test structure before visuals. Fast iteration on layout, navigation, and information density.",
  },
  {
    n: "04.",
    title: "User Research",
    body:
      "Competitive analysis, customer research, and user surveys — with a habit of turning findings into a clear value proposition.",
  },
  {
    n: "05.",
    title: "Design Systems",
    body:
      "Building in components, styles, and variants so screens stay consistent and every change scales across the file, not just the frame.",
  },
  {
    n: "06.",
    title: "Design Thinking & Problem Solving",
    body:
      "Framing the real problem before the pixel. Curious, careful, and focused on user-centered outcomes over surface polish.",
  },
];

const press = [
  { title: "Figma for UX Design", place: "LinkedIn Learning · Jun 2026" },
  { title: "UX Design Advanced Job Simulation", place: "Lloyds Banking Group (Forage) · Apr 2026" },
  { title: "UX Design Introduction Job Simulation", place: "Lloyds Banking Group (Forage) · Apr 2026" },
  { title: "SAP Hackfest 2025 — Regional Round", place: "CGC Landran, Mohali" },
  { title: "SAP Hackfest 2024 — National Level", place: "Idea Presentation · CGC Landran" },
  { title: "24-Hour Hackathon", place: "CGC Jhanjeri · 2024" },
];

const experience = [
  {
    role: "UX Design Job Simulation",
    org: "Lloyds Banking Group (Forage)",
    meta: "Remote · Apr 2026",
    points: [
      "Completed Introduction and Advanced job simulations covering the end-to-end UX process.",
      "Conducted competitive analysis, customer research, and user survey design.",
      "Researched customer spending habits and developed a customer value proposition.",
      "Designed and presented the value proposition to a simulated stakeholder audience.",
    ],
  },
  {
    role: "Design & Media Team Member",
    org: "Ecominions Club — Chandigarh Group of Colleges, Landran",
    meta: "",
    points: [
      "Contributed creative and promotional content for club initiatives.",
      "Collaborated with the team on visual campaigns and event design.",
    ],
  },
  {
    role: "Media Team Member",
    org: "E-Cell Department — Chandigarh Group of Colleges, Landran",
    meta: "",
    points: [
      "Responsible for graphic design and visual communication for college events.",
      "Supported outreach initiatives through consistent visual branding.",
    ],
  },
];

const education = [
  {
    year: "2023 — 2026",
    title: "B.Sc. Graphic & Web Design",
    place: "Chandigarh Group of Colleges, Landran",
  },
  {
    year: "2023",
    title: "Class 12 — CBSE · 69.2%",
    place: "PM SHRI Kendriya Vidyalaya OCF, Chandigarh",
  },
  {
    year: "2021",
    title: "Class 10 — CBSE · 73.8%",
    place: "PM SHRI Kendriya Vidyalaya OCF, Chandigarh",
  },
];

const achievements = [
  "SAP Hackfest 2024 — Idea Presentation, National Level (CGC Landran)",
  "SAP Hackfest 2025 — Regional Round Participant (CGC Landran, Mohali)",
  "24-Hour Hackathon Participant, CGC Jhanjeri (2024)",
  "Figma for UX Design — LinkedIn Learning (Jun 2026)",
  "UX Design Advanced Job Simulation — Lloyds Banking Group / Forage (Apr 2026)",
  "UX Design Introduction Job Simulation — Lloyds Banking Group / Forage (Apr 2026)",
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Nav />
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <Press />
      <main className="mx-auto max-w-[80rem] px-6 sm:px-10">
        <About />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  const resumeUrl = "/__l5e/assets-v1/57583e3e-774d-48e8-b719-a890bbd5e26a/Karan_Saxena_UI_UX_GraphicDesigner.pdf";
  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[68rem] items-center justify-between px-6 py-5 sm:px-10">
        <Link to="/" className="text-sm font-semibold tracking-tight">
          Karan Saxena
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground sm:flex">
          <a href="#work" className="transition-colors hover:text-foreground">Work</a>
          <a href="#skills" className="transition-colors hover:text-foreground">Skills</a>
          <a href="#about" className="transition-colors hover:text-foreground">About</a>
          <a href="#contact" className="transition-colors hover:text-foreground">Contact</a>
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Resume ↗
          </a>
        </nav>
      </div>
      <div className="mx-auto max-w-[68rem] px-6 sm:px-10">
        <div className="h-px bg-foreground/15" />
      </div>
    </header>
  );
}

function MarqueeText({ text, className }: { text: string; className?: string }) {
  const content = `${text} \u00A0\u00A0\u00A0 `;
  return (
    <div className={`flex w-max animate-marquee whitespace-nowrap ${className ?? ""}`}>
      <span className="inline-block">{content}</span>
      <span className="inline-block">{content}</span>
      <span className="inline-block">{content}</span>
      <span className="inline-block">{content}</span>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-[calc(100vh-4.5rem)] flex-col overflow-hidden pt-6 sm:pt-10">
      {/* Dual marquee sandwich — top line, bio row, bottom line */}
      <div className="flex flex-1 flex-col justify-center gap-2 sm:gap-4">
        <div className="relative overflow-hidden">
          <MarqueeText
            text="UI/UX DESIGNER "
            className="font-display text-[16vw] font-bold leading-[0.9] tracking-[-0.04em] text-foreground"
          />
        </div>

        {/* Middle bio row — where the LuxeFrame headshot would sit */}
        <div className="mx-auto flex w-full max-w-[80rem] items-center justify-center px-6 py-4 sm:px-10 sm:py-8">
          <div className="max-w-xl text-center sm:text-left">
            <p className="text-lg leading-relaxed text-foreground/85 sm:text-xl">
              I&rsquo;m <span className="font-medium text-foreground">Karan Saxena</span>, a graphic &amp; web design
              student focused on crafting user-friendly interfaces and engaging digital experiences —
              seeking to learn, innovate, and contribute to meaningful digital products.
            </p>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <MarqueeText
            text="UI/UX DESIGNER "
            className="font-display text-[16vw] font-bold leading-[0.9] tracking-[-0.04em] text-foreground"
          />
        </div>
      </div>

      {/* Bottom contact links */}
        <div className="mx-auto w-full max-w-[80rem] px-6 pb-8 pt-14 sm:px-10 sm:pt-20">
        <div className="flex flex-col items-start justify-between gap-3 text-sm text-foreground/70 sm:flex-row sm:items-center">
          <a href="mailto:karansaxena5120@gmail.com" className="transition-colors hover:text-foreground">
            karansaxena5120@gmail.com
          </a>
          <a href="tel:+917740033296" className="transition-colors hover:text-foreground">
            +91 77400 33296
          </a>
          <a href="https://www.linkedin.com/in/karan-saxena09" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setSeen(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return { ref, seen };
}

function useEditableImage(key: string, defaultImage?: string) {
  const storageKey = `project-thumb-${key}`;
  const [customUrl, setCustomUrl] = useState<string | null>(() => {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  });
  const imageUrl = customUrl || defaultImage;

  const setImageUrl = (val: string) => {
    const trimmed = val.trim();
    if (trimmed && trimmed !== defaultImage) {
      try {
        localStorage.setItem(storageKey, trimmed);
      } catch {}
      setCustomUrl(trimmed);
    } else {
      try {
        localStorage.removeItem(storageKey);
      } catch {}
      setCustomUrl(null);
    }
  };

  return { imageUrl, setImageUrl, isCustom: !!customUrl };
}

function ProjectCard({ p, editMode }: { p: (typeof projects)[number]; editMode?: boolean }) {
  const { ref, seen } = useReveal<HTMLDivElement>();
  const { imageUrl, setImageUrl, isCustom } = useEditableImage(p.no, p.image);
  const [imgError, setImgError] = useState(false);
  const hasImage = !!imageUrl && !imgError;

  const inner = (
    <div className="group relative overflow-hidden bg-[color-mix(in_oklab,var(--ink-deep)_5%,var(--paper))]">
      {hasImage ? (
        <img
          src={imageUrl}
          alt={`${p.client} — ${p.title}`}
          loading="lazy"
          onError={() => setImgError(true)}
          className="aspect-[4/5] h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex aspect-[4/5] h-full w-full items-center justify-center bg-foreground/5">
          <span className="font-display text-xl font-medium tracking-tight text-foreground/30">
            Coming Soon
          </span>
        </div>
      )}
      {/* hover overlay with tags + blurb */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <p className="text-sm leading-snug text-white/90 line-clamp-3">{p.blurb}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/40 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-white/90"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      {editMode && (
        <div className="absolute inset-x-0 bottom-0 bg-background/95 p-3 backdrop-blur-sm">
          <label className="block text-[10px] uppercase tracking-wider text-foreground/60">Thumbnail URL</label>
          <input
            type="text"
            defaultValue={isCustom ? imageUrl : ""}
            placeholder="Paste image URL…"
            onBlur={(e) => { setImgError(false); setImageUrl(e.target.value); }}
            className="mt-1 w-full rounded border border-foreground/20 bg-transparent px-2 py-1 text-xs text-foreground outline-none focus:border-foreground/50"
          />
        </div>
      )}
    </div>
  );
  return (
    <div
      ref={ref}
      className={`transition-all duration-[900ms] ease-out ${
        seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      {!editMode && p.href ? (
        <Link to={p.href} className="block">
          {inner}
        </Link>
      ) : (
        <div className="block">{inner}</div>
      )}
      <div className="mt-4">
        {!editMode && p.href ? (
          <Link to={p.href} className="font-display text-2xl font-medium tracking-tight text-foreground transition-colors hover:text-foreground/60 sm:text-3xl">
            {p.client.split(" · ")[0]}
          </Link>
        ) : (
          <span className="font-display text-2xl font-medium tracking-tight text-foreground/40 sm:text-3xl">
            {p.client.split(" · ")[0]}
          </span>
        )}
      </div>
    </div>
  );
}

function Projects() {
  const [editMode, setEditMode] = useState(false);
  return (
    <section id="work" className="mx-auto mt-24 max-w-[80rem] px-6 sm:mt-32 sm:px-10">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-foreground/70">Selected Work</h2>
        <button
          onClick={() => setEditMode((v) => !v)}
          className="rounded border border-foreground/20 px-3 py-1 text-xs uppercase tracking-wider transition-colors hover:bg-foreground/5"
        >
          {editMode ? "Done" : "Edit Thumbnails"}
        </button>
      </div>
      <div className="grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, 3).map((p) => (
          <ProjectCard key={p.no} p={p} editMode={editMode} />
        ))}
      </div>
      {projects.length > 3 && (
        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(3).map((p) => (
            <ProjectCard key={p.no} p={p} editMode={editMode} />
          ))}
        </div>
      )}
    </section>
  );
}

function StickyLayout({
  label,
  heading,
  children,
  id,
}: {
  label: string;
  heading: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="mx-auto mt-32 max-w-[80rem] px-6 sm:mt-40 sm:px-10">
      <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-[5fr_8fr] lg:gap-x-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-foreground/50">{label}</div>
          <p className="font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            {heading}
          </p>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <StickyLayout id="skills" label="Proficiency" heading="My Skillset">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {skillCards.map((s) => (
          <div
            key={s.n}
            className="rounded-sm border border-foreground/15 bg-[color-mix(in_oklab,var(--ink-deep)_3%,var(--paper))] p-7 transition-transform duration-500 hover:scale-[1.02]"
          >
            <div className="font-display text-lg font-medium text-foreground/50">{s.n}</div>
            <div className="mt-6 font-display text-xl font-medium tracking-tight sm:text-2xl">
              {s.title}
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground/70">{s.body}</p>
          </div>
        ))}
      </div>
    </StickyLayout>
  );
}

function Press() {
  return (
    <StickyLayout id="press" label="Press" heading="Coverage and recognition.">
      <div className="border-t border-foreground/20">
        {press.map((a) => (
          <a
            key={a.title}
            href="#contact"
            className="group flex items-center justify-between gap-6 border-b border-foreground/20 py-6 transition-colors hover:text-foreground"
          >
            <div>
              <div className="font-display text-xl font-medium tracking-tight sm:text-2xl">
                {a.title}
              </div>
              <div className="mt-1 text-sm text-foreground/60">{a.place}</div>
            </div>
            <span className="font-display text-sm text-foreground/50 transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </a>
        ))}
      </div>
    </StickyLayout>
  );
}

function Experience() {
  return (
    <StickyLayout id="experience" label="Experience & Leadership" heading="Where I've been building things.">
      <div className="space-y-10">
        {experience.map((e) => (
          <div key={e.role} className="border-t border-foreground/20 pt-6">
            <div className="font-display text-xl font-medium tracking-tight sm:text-2xl">
              {e.role}
            </div>
            <div className="mt-1 text-sm text-foreground/70">{e.org}</div>
            {e.meta && (
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-foreground/50">
                {e.meta}
              </div>
            )}
            <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-foreground/80">
              {e.points.map((pt) => (
                <li key={pt} className="flex gap-3">
                  <span className="mt-2 inline-block h-px w-4 flex-shrink-0 bg-foreground/40" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </StickyLayout>
  );
}


function About() {
  return (
    <section id="about" className="mt-32 border-t border-foreground/15 pt-16 sm:mt-40">
      <div className="mb-16 flex items-baseline justify-between">
        <h2 className="text-sm font-medium uppercase tracking-[0.2em]">About</h2>
        <span className="text-xs text-muted-foreground">Designing since 2023</span>
      </div>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/85 sm:text-xl">
        <p>
          Not just another passionate or aspiring designer, but a creative designer
          focused on crafting user-friendly interfaces and engaging digital experiences.
        </p>
        <p>
          Currently studying B.Sc. Graphic & Web Design at CGC Landran. Seeking an
          opportunity to learn, innovate, and contribute to meaningful digital products —
          open to internships and collaborative briefs.
        </p>
      </div>

      <div className="mt-20 grid gap-y-6 border-t border-foreground/15 pt-10 text-sm sm:grid-cols-3">
        <Stat label="Hackathons" value="03" />
        <Stat label="Club design teams" value="02" />
        <Stat label="Languages" value="EN · HI · PA" />
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-4xl font-medium tracking-tight">{value}</div>
      <div className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

function Education() {
  return (
    <section id="education" className="mt-32 border-t border-foreground/15 pt-16 sm:mt-40">
      <div className="mb-16 flex items-baseline justify-between">
        <h2 className="text-sm font-medium uppercase tracking-[0.2em]">
          Education & achievements
        </h2>
        <span className="text-xs text-muted-foreground">2021 — present</span>
      </div>

      <ul className="mb-20 divide-y divide-foreground/15 border-y border-foreground/15">
        {education.map((e) => (
          <li key={e.title} className="grid grid-cols-1 gap-2 py-8 sm:grid-cols-[8rem_1fr] sm:gap-10">
            <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {e.year}
            </span>
            <div>
              <div className="font-display text-xl tracking-tight sm:text-2xl">{e.title}</div>
              <div className="mt-1 text-sm text-muted-foreground">{e.place}</div>
            </div>
          </li>
        ))}
      </ul>

      <p className="mb-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">Achievements</p>
      <ul className="space-y-3 text-base text-foreground/85 sm:text-lg">
        {achievements.map((a) => (
          <li key={a} className="flex gap-4">
            <span className="mt-3 inline-block h-px w-6 flex-shrink-0 bg-foreground/40" />
            <span>{a}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mt-32 border-t border-foreground/15 pt-16 sm:mt-40">
      <p className="mb-10 text-xs uppercase tracking-[0.2em] text-muted-foreground">Contact</p>
      <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
        Have a project, brief,
        <br />
        or internship in mind?
      </h2>
      <div className="mt-12 grid gap-10 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">Email</p>
          <a
            href="mailto:karansaxena5120@gmail.com"
            className="mt-3 inline-block text-xl underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground sm:text-2xl"
          >
            karansaxena5120@gmail.com
          </a>
          <p className="mt-6 text-xs uppercase tracking-[0.15em] text-muted-foreground">Phone</p>
          <a
            href="tel:+917740033296"
            className="mt-3 inline-block text-lg underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground sm:text-xl"
          >
            +91 77400 33296
          </a>
          <p className="mt-6 text-xs uppercase tracking-[0.15em] text-muted-foreground">LinkedIn</p>
          <a
            href="https://www.linkedin.com/in/karan-saxena09"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-lg underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground sm:text-xl"
          >
            linkedin.com/in/karan-saxena09 ↗
          </a>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">Based in</p>
          <p className="mt-3 text-lg sm:text-xl">Chandigarh, India</p>
          <p className="mt-6 text-xs uppercase tracking-[0.15em] text-muted-foreground">Languages</p>
          <p className="mt-3 text-base sm:text-lg">English · Hindi · Punjabi</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto mt-32 max-w-[68rem] border-t border-foreground/15 px-6 py-10 sm:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-muted-foreground">
        <span>© 2025 Karan Saxena</span>
        <a href="#top" className="transition-colors hover:text-foreground">Back to top ↑</a>
      </div>
    </footer>
  );
}
