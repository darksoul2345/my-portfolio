import { createFileRoute, Link } from "@tanstack/react-router";
import apexHero from "@/assets/apex-hero.png";
import apexFull from "@/assets/apex-full.svg";
import apexShowcase from "@/assets/apex-mockup-showcase.png";

export const Route = createFileRoute("/work/apex")({
  head: () => ({
    meta: [
      { title: "APEX — My First UI Design Exploration · Karan Saxena" },
      {
        name: "description",
        content:
          "A 3-day self-initiated UI exploration: designing a fintech landing page in Figma to practice layout, spacing, typography, and component thinking.",
      },
      { property: "og:title", content: "APEX — My First UI Design Exploration" },
      {
        property: "og:description",
        content:
          "A 3-day Figma exploration designing a clean, modern fintech landing page.",
      },
      { property: "og:image", content: apexHero },
      { name: "twitter:image", content: apexHero },
    ],
  }),
  component: ApexCaseStudy,
});

const meta = [
  { label: "Type", value: "Personal concept project" },
  { label: "Duration", value: "3 days" },
  { label: "Role", value: "UI designer" },
  { label: "Tools", value: "Figma" },
];

const sections = [
  "Hero",
  "Trusted companies",
  "Automation features",
  "Product overview",
  "Payment solutions",
  "Feature cards",
  "Analytics",
  "Merchant stories",
  "Footer",
];

const learned = [
  "Auto Layout",
  "Consistent spacing",
  "Grid alignment",
  "Typography hierarchy",
  "Card layouts",
  "CTA placement",
  "Component reuse",
  "Landing-page structure",
];

const redesign = [
  "Add responsive mobile and tablet versions.",
  "Define a complete design system.",
  "Improve accessibility (contrast, focus, motion).",
  "Design more realistic interactions and micro-states.",
  "Run a small round of user research before starting.",
  "Add light usability testing on the key flows.",
];

function BrowserMockup({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="mt-16 overflow-hidden rounded-sm bg-[#0d0d0d]">
      <div className="flex items-center gap-2 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      </div>
      <img src={src} alt={alt} className="h-auto w-full" />
      {caption && (
        <figcaption className="px-6 py-4 text-xs uppercase tracking-[0.18em] text-[color:rgba(255,255,255,0.5)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function ApexCaseStudy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-[68rem] items-center justify-between px-6 pt-8 sm:px-10 sm:pt-10">
        <Link to="/" className="font-display text-lg font-semibold tracking-tight">
          Karan Saxena
        </Link>
        <Link
          to="/"
          hash="work"
          className="text-sm underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
        >
          ← All work
        </Link>
      </header>

      <main className="mx-auto max-w-[68rem] px-6 sm:px-10">
        <section className="pt-20 pb-16 sm:pt-28">
          <p className="mb-10 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="inline-block h-px w-8 bg-foreground/60" />
            Exploration · 2025
          </p>
          <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-7xl">
            APEX — my first UI
            <br />
            design exploration.
          </h1>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            A self-initiated study where I designed a fintech landing page in
            Figma over three days — to practice layout, spacing, typography,
            and component-based thinking. Not a client case study, just an
            honest exploration.
          </p>
        </section>

        <section className="grid gap-6 border-y border-foreground/15 py-10 sm:grid-cols-4">
          {meta.map((m) => (
            <div key={m.label}>
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {m.label}
              </p>
              <p className="mt-2 font-display text-lg tracking-tight">{m.value}</p>
            </div>
          ))}
        </section>

        <BrowserMockup
          src={apexShowcase}
          alt="APEX landing page presented in floating browser mockups on a dark backdrop."
          caption="Presentation mockup — APEX landing, 2025"
        />

        <BrowserMockup
          src={apexHero}
          alt="APEX landing page hero — Make every transaction a reason to come back."
          caption="Hero section — APEX landing, 2025"
        />

        <Prose title="Introduction">
          <p>
            As I started learning UI design, I wanted to challenge myself by
            designing a landing page for a fintech company. Fintech products
            need to communicate trust, simplicity, and professionalism — a
            useful frame to practice a modern website inside.
          </p>
          <p>
            This became my first complete landing page and helped me
            understand layout, spacing, typography, visual hierarchy, and
            component-based design.
          </p>
        </Prose>

        <Prose title="Why I chose this project">
          <p>
            When I started learning Figma, I noticed many modern fintech sites
            share clean layouts and minimal interfaces. I wanted to recreate
            that feeling and add a few of my own decisions on top.
          </p>
          <ul>
            <li>Practice designing a real-world landing page.</li>
            <li>Learn visual hierarchy.</li>
            <li>Improve my understanding of spacing.</li>
            <li>Build reusable UI components.</li>
            <li>Create a piece for my portfolio.</li>
          </ul>
        </Prose>

        <Prose title="The challenge">
          <p>Since this was my first UI project, a few things were genuinely hard:</p>
          <ul>
            <li>Deciding how to arrange the content.</li>
            <li>Creating a clean layout.</li>
            <li>Maintaining consistent spacing.</li>
            <li>Choosing typography.</li>
            <li>Keeping it simple without feeling empty.</li>
          </ul>
        </Prose>

        <Prose title="My process">
          <p>
            Instead of jumping into Figma, I first studied fintech sites for
            inspiration. I noticed recurring patterns — large headlines, clean
            white backgrounds, black CTAs, product screenshots, card-based
            layouts, generous whitespace — and used them as a starting grammar
            before planning the page structure.
          </p>
        </Prose>

        <section className="mt-24">
          <h2 className="font-display text-sm font-medium uppercase tracking-[0.2em]">
            Sections I built
          </h2>
          <ul className="mt-8 divide-y divide-foreground/15 border-y border-foreground/15">
            {sections.map((s, i) => (
              <li
                key={s}
                className="flex items-baseline justify-between py-5 font-display text-xl tracking-tight sm:text-2xl"
              >
                <span>{s}</span>
                <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <BrowserMockup
          src={apexFull}
          alt="Full APEX landing page composition"
          caption="Full page composition — Figma, 2025"
        />

        <Prose title="Visual decisions">
          <p>
            <strong>Color.</strong> A minimal palette — white for simplicity,
            black for text and CTAs, yellow for highlight moments, and a soft
            gray to separate sections without adding noise.
          </p>
          <p>
            <strong>Typography.</strong> Large headings to anchor each section,
            smaller body type for support. The contrast in size is what
            actually creates the hierarchy.
          </p>
          <p>
            <strong>Spacing.</strong> The biggest lesson — spacing matters as
            much as the elements themselves. Generous whitespace gave the page
            room to breathe.
          </p>
          <p>
            <strong>Components.</strong> Buttons, cards, nav items, feature
            blocks, and product previews were all reused — a small first taste
            of what a design system feels like.
          </p>
        </Prose>

        <section className="mt-24 grid gap-16 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-sm font-medium uppercase tracking-[0.2em]">
              What went well
            </h2>
            <ul className="mt-8 space-y-3 text-base text-foreground/85 sm:text-lg">
              {learned.map((l) => (
                <li key={l} className="flex gap-4">
                  <span className="mt-3 inline-block h-px w-6 flex-shrink-0 bg-foreground/40" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-sm font-medium uppercase tracking-[0.2em]">
              Where I struggled
            </h2>
            <div className="mt-8 space-y-4 text-base leading-relaxed text-foreground/85 sm:text-lg">
              <p>Choosing spacing between sections.</p>
              <p>Keeping the layout balanced.</p>
              <p>Picking font sizes that felt right together.</p>
              <p>Organising information so it could be scanned, not just read.</p>
              <p className="text-muted-foreground">
                I worked through these by studying reference sites closely and
                iterating the design until each section earned its place.
              </p>
            </div>
          </div>
        </section>

        <Prose title="What I learned">
          <p>
            More than Figma craft, this project taught me visual hierarchy,
            composition, consistency, color balance, layout planning,
            component thinking, whitespace, and user-focused presentation.
          </p>
          <p>
            The biggest takeaway: good UI isn't about adding more — it's about
            making information easier to understand.
          </p>
        </Prose>

        <Prose title="If I redesigned it today">
          <ul>
            {redesign.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Prose>

        <Prose title="Reflection">
          <p>
            This project is the beginning of my UI design journey. It's not
            perfect, and that's the point — it reflects a willingness to
            learn, experiment, and improve. It gave me a foundation in
            layout, typography, spacing, and component thinking, and the
            motivation to keep building better digital experiences.
          </p>
        </Prose>

        <section className="mt-32 flex flex-wrap items-center justify-between gap-6 border-t border-foreground/15 pt-10">
          <Link
            to="/"
            hash="work"
            className="font-display text-xl tracking-tight underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground sm:text-2xl"
          >
            ← Back to selected work
          </Link>
          <a
            href="mailto:karansaxena5120@gmail.com"
            className="text-sm underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
          >
            karansaxena5120@gmail.com
          </a>
        </section>
      </main>

      <footer className="mx-auto mt-32 max-w-[68rem] border-t border-foreground/15 px-6 py-10 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <span>© 2025 Karan Saxena</span>
          <Link to="/" className="hover:text-foreground">Home ↑</Link>
        </div>
      </footer>
    </div>
  );
}

function Prose({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-24">
      <h2 className="font-display text-sm font-medium uppercase tracking-[0.2em]">
        {title}
      </h2>
      <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-foreground/85 sm:text-lg [&_ul]:list-none [&_ul]:space-y-3 [&_li]:relative [&_li]:pl-6 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.85em] [&_li]:before:h-px [&_li]:before:w-3 [&_li]:before:bg-foreground/40">
        {children}
      </div>
    </section>
  );
}