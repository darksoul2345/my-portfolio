import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/work/nuance")({
  head: () => ({
    meta: [
      { title: "Nuance — UX Case Study · Karan Saxena" },
      {
        name: "description",
        content:
          "Nuance is a campus web tool that helps students understand every real side of a live policy debate at their own university — sourced, neutral, and built mobile-first.",
      },
      { property: "og:title", content: "Nuance — UX Case Study" },
      {
        property: "og:description",
        content:
          "A 2-week self-directed UX case study: research, IA, and a sourced multi-position issue page for live campus debates.",
      },
    ],
  }),
  component: NuanceCaseStudy,
});

const meta = [
  { label: "Client", value: "Self-directed portfolio project" },
  { label: "Role", value: "UX research, IA, UI, prototyping" },
  { label: "Platform", value: "Web · mobile-first" },
  { label: "Duration", value: "2 weeks" },
];

const researchStats = [
  { n: "6/6", t: "named a friend or group chat as their first source of political information — not a notice or article" },
  { n: "5/6", t: "described the opposing side's reasoning with a flattened, motive-based guess rather than an actual argument" },
  { n: "0/6", t: "had read the official policy notice before I showed it to them mid-interview" },
  { n: "100%", t: "could state their own position fluently, with specific personal reasons, immediately" },
  { n: "2", t: "existing 'both sides' tools audited (AllSides, Ground News) — both built for national news, not local policy" },
  { n: "3", t: "genuine, distinct positions found on the issue — for, against, conditional — not a clean binary" },
];

const insights = [
  "Students don't lack information about debates — they lack an accurate model of why the other side believes what it believes.",
  "Information arrives through people, not sources — any tool competing for attention has to be as fast and scannable as a forwarded message.",
  "Opinions shift on specific facts and named sources, never on volume of talking points or repeated framing.",
  "Forcing a left/right binary onto a local issue actively misleads — most real campus debates have three or more genuine positions.",
];

const hmw = [
  "HMW show the opposing argument without it feeling like homework?",
  "HMW make 'both sides' as quick as the WhatsApp forward it replaces?",
  "HMW separate agreed facts from genuine values disagreements?",
  "HMW avoid a binary when a real debate has three sides?",
];

const principles = [
  "Never force a binary when a real debate has more sides.",
  "Every claim links to a named, real source.",
  "Facts and values are always shown as separate categories.",
  "Scannable, mobile-first — built to compete with a forwarded message.",
  "A visible 'last reviewed' date and correction link on every page.",
  "No colour-coding of positions, to avoid implying a left/right spectrum.",
];

const findings = [
  { task: "Find what both sides agree on", finding: "2 of 6 didn't notice the Facts vs. Values section at all.", sev: "Major" },
  { task: "Describe the opposing side's reasoning", finding: "Module comparing 'assumption vs. actual argument' was read as confusing by 3 participants.", sev: "Major" },
  { task: "Find the source behind a claim", finding: "Found the source pill but weren't sure it was tappable.", sev: "Minor" },
  { task: "Open an issue from the home screen", finding: "Expected a vote/poll, not an explainer.", sev: "Minor" },
  { task: "Judge whether the framing felt neutral", finding: "1 participant felt disputed-fact ordering subtly favoured one side.", sev: "Blocker" },
  { task: "Submit a correction", finding: "Found the link but unsure what happens after submitting.", sev: "Minor" },
];

function NuanceCaseStudy() {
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
            UX case study · 2025
          </p>
          <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-7xl">
            Nuance — both sides
            <br />
            of every campus debate.
          </h1>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            A campus web tool that helps students understand every real side of
            a live policy debate at their own university — sourced, neutral,
            and built mobile-first.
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

        {/* Hero issue-page mock */}
        <IssueMock />

        <Prose title="The project">
          <p>
            This was a self-directed case study to explore a real, unsolved UX
            problem: helping students understand the opposing side of a live
            campus debate, not just their own. I scoped it around an actual
            policy argument happening on my own campus — a proposed mandatory
            attendance policy — so every interview and test reflected real
            opinions, not hypothetical ones.
          </p>
        </Prose>

        <section className="mt-24">
          <h2 className="font-display text-sm font-medium uppercase tracking-[0.2em]">
            Research
          </h2>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            Interviews, observation, and competitive analysis to understand
            how students form opinions on campus issues — and where existing
            "both sides" tools fall short.
          </p>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {researchStats.map((s) => (
              <li key={s.n} className="flex items-start gap-4">
                <span
                  className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-full border-2 font-display text-sm font-semibold"
                  style={{ borderColor: "var(--brand-blue)", color: "var(--brand-blue)" }}
                >
                  {s.n}
                </span>
                <span className="pt-1 text-sm leading-relaxed text-foreground/80 sm:text-base">
                  {s.t}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-24">
          <h2 className="font-display text-sm font-medium uppercase tracking-[0.2em]">
            Key research insights
          </h2>
          <ol className="mt-10 grid gap-10 sm:grid-cols-2">
            {insights.map((i, idx) => (
              <li key={i}>
                <div
                  className="font-display text-4xl font-medium"
                  style={{ color: "var(--brand-blue)" }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <p className="mt-3 text-base leading-relaxed text-foreground/85 sm:text-lg">
                  {i}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <Prose title="The problem">
          <p>
            On campus, every semester brings at least one issue that splits
            student opinion — a fee hike, a new policy, a cancelled event.
            These debates play out almost entirely in WhatsApp forwards and
            Instagram stories, fragments that flatten the other side's
            argument into a motive instead of a reason.
          </p>
          <p>
            Existing "both sides" tools like AllSides and Ground News solve
            this at the scale of national news bias — nobody has built the
            equivalent for the fast-moving, hyper-local debates that never
            get traditional media coverage at all.
          </p>
        </Prose>

        <section className="mt-24">
          <h2 className="font-display text-sm font-medium uppercase tracking-[0.2em]">
            Ideation
          </h2>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            A How-Might-We sketching sprint to brainstorm directions and
            narrow focus to the components that mattered most.
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {hmw.map((q) => (
              <li
                key={q}
                className="rounded-md border border-foreground/15 px-5 py-4 text-sm leading-relaxed sm:text-base"
              >
                {q}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-24">
          <h2 className="font-display text-sm font-medium uppercase tracking-[0.2em]">
            The concept
          </h2>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            After several rounds of sketching and testing structural ideas, a
            clear direction emerged.
          </p>
          <p className="mt-6 max-w-2xl font-display text-2xl leading-snug tracking-tight sm:text-3xl">
            Nuance — a tool to help students understand every real side of a
            campus debate, sourced and built for their own university.
          </p>
          <p className="mt-10 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Core principles
          </p>
          <ul className="mt-4 space-y-3 text-base text-foreground/85 sm:text-lg">
            {principles.map((p) => (
              <li key={p} className="flex gap-4">
                <span className="mt-3 inline-block h-px w-6 flex-shrink-0 bg-foreground/40" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-24">
          <h2 className="font-display text-sm font-medium uppercase tracking-[0.2em]">
            User testing
          </h2>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            Moderated usability sessions with 6 students, using a pre/post
            comprehension-check design: ask what they think the other side
            believes, let them use the prototype, then ask again.
          </p>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  <th className="border-b-2 border-foreground/60 py-3 pr-4">#</th>
                  <th className="border-b-2 border-foreground/60 py-3 pr-4">Task</th>
                  <th className="border-b-2 border-foreground/60 py-3 pr-4">Finding</th>
                  <th className="border-b-2 border-foreground/60 py-3">Severity</th>
                </tr>
              </thead>
              <tbody>
                {findings.map((f, i) => (
                  <tr key={f.task} className="align-top">
                    <td className="border-b border-foreground/15 py-4 pr-4 text-muted-foreground">
                      {i + 1}
                    </td>
                    <td className="border-b border-foreground/15 py-4 pr-4 font-medium">
                      {f.task}
                    </td>
                    <td className="border-b border-foreground/15 py-4 pr-4 text-foreground/80">
                      {f.finding}
                    </td>
                    <td className="border-b border-foreground/15 py-4">
                      <SeverityPill level={f.sev} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className="mt-10 max-w-2xl border-l-4 bg-secondary/40 px-6 py-5"
            style={{ borderColor: "var(--brand-blue)" }}
          >
            <p className="text-base leading-relaxed sm:text-lg">
              <strong>5 of 6</strong> participants gave a more specific,
              accurate description of the opposing side's reasoning after
              using the prototype.
            </p>
            <p className="mt-3 text-base leading-relaxed sm:text-lg">
              <strong>5 of 6</strong> rated the framing as neutral; the one
              exception led directly to fixing the disputed-fact ordering
              bug above.
            </p>
          </div>
        </section>

        <Prose title="The solution">
          <p>
            A campus-scoped issue page that presents multiple sourced
            positions — not a binary — and separates agreed facts from
            disputed facts from genuine values disagreements. Every position
            gets a fair, accurate, and sourced account rather than the
            flattened version students were repeating to each other.
          </p>
        </Prose>

        <SolutionMock />

        <Prose title="Facts vs. values">
          <p>
            Every issue page opens by separating what's actually agreed on
            from what's genuinely in dispute, and from what is simply a
            values disagreement with no factual answer. This single design
            decision was the most important fix to come out of research — it
            stops the tool from quietly implying a false balance between a
            settled fact and an opinion.
          </p>
          <p>
            <strong>Why it matters.</strong> Without this split, a "both
            sides" format can accidentally treat a disputed statistic and a
            genuine value disagreement as equally uncertain — which is
            itself a form of bias.
          </p>
        </Prose>

        <Prose title="Final thoughts">
          <p>
            Nuance's final design is the result of research, honest
            tradeoffs, and iteration. User trust was the priority throughout
            — every structural choice (no binary, visible sourcing, separated
            facts and values) traces back to a specific research finding
            rather than a visual preference.
          </p>
          <p>
            The hardest part of this project was never the interface — it
            was the editorial logic underneath it: deciding how to structure
            disagreement without quietly taking a side through layout,
            ordering, or colour.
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
      <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-foreground/85 sm:text-lg">
        {children}
      </div>
    </section>
  );
}

function SeverityPill({ level }: { level: string }) {
  const styles: Record<string, { bg: string; fg: string }> = {
    Minor: { bg: "#E8E4DD", fg: "#5A5548" },
    Major: { bg: "#F0EBE3", fg: "#6B5B3E" },
    Blocker: { bg: "#F5EDE8", fg: "#7A4A3A" },
  };
  const s = styles[level] ?? styles.Minor;
  return (
    <span
      className="inline-block rounded-full px-3 py-1 text-xs font-semibold"
      style={{ background: s.bg, color: s.fg }}
    >
      {level}
    </span>
  );
}

function IssueMock() {
  return (
    <figure className="mt-16 overflow-hidden rounded-lg border border-foreground/10 bg-white shadow-[0_30px_60px_-30px_rgba(20,10,60,0.35)]">
      <div className="flex items-center gap-4 border-b border-foreground/10 bg-secondary/60 px-5 py-3 text-xs">
        <span className="font-display font-semibold tracking-tight">nuance</span>
        <span className="text-muted-foreground">Home · Issues · About</span>
      </div>
      <div className="p-6 sm:p-8">
        <p className="font-display text-lg font-semibold tracking-tight sm:text-xl">
          New mandatory attendance policy
        </p>
        <p className="mt-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">
          Last reviewed 2 days ago · 3 positions
        </p>
        <div className="mt-5 rounded-md bg-secondary px-4 py-3 text-sm leading-relaxed">
          Should 85% attendance be required for exam eligibility, with no
          exceptions unless pre-approved two weeks in advance?
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <PositionCard tag="Against" tagColor="#a83734" tagBg="#FDEDEC" stance="Too rigid for real circumstances" />
          <PositionCard tag="Conditional" tagColor="#8a6313" tagBg="#FBF2E0" stance="Support it, with exceptions" />
          <PositionCard tag="For" tagColor="#1f7a4a" tagBg="#EAF7EF" stance="Needed to fix dropout rates" />
        </div>
      </div>
    </figure>
  );
}

function PositionCard({
  tag,
  tagColor,
  tagBg,
  stance,
}: {
  tag: string;
  tagColor: string;
  tagBg: string;
  stance: string;
}) {
  return (
    <div className="rounded-md border border-foreground/10 p-4">
      <span
        className="inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
        style={{ background: tagBg, color: tagColor }}
      >
        {tag}
      </span>
      <p className="mt-2 text-sm font-medium">{stance}</p>
      <div className="mt-3 space-y-1.5">
        <div className="h-1.5 w-full rounded bg-foreground/10" />
        <div className="h-1.5 w-3/5 rounded bg-foreground/10" />
      </div>
    </div>
  );
}

function SolutionMock() {
  return (
    <figure className="mt-12 overflow-hidden rounded-lg border border-foreground/10 bg-white shadow-[0_30px_60px_-30px_rgba(20,10,60,0.35)]">
      <div className="border-b border-foreground/10 bg-secondary/60 px-5 py-3 text-xs font-semibold">
        nuance — issue page
      </div>
      <div className="p-6 sm:p-8">
        <p
          className="text-[10px] font-bold uppercase tracking-[0.12em]"
          style={{ color: "var(--brand-blue)" }}
        >
          Live campus issue
        </p>
        <p className="mt-1 font-display text-xl font-semibold tracking-tight">
          New mandatory attendance policy
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Last reviewed 2 days ago · Source: Dean of Students notice, Mar 14
        </p>

        <p className="mt-6 text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
          Facts vs. values
        </p>
        <ul className="mt-3 space-y-2 text-sm">
          <li className="flex gap-3">
            <span
              className="mt-0.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase"
              style={{ background: "#EAF7EF", color: "#1f7a4a" }}
            >
              Agreed
            </span>
            <span>Attendance dropped 11% across lecture courses this year.</span>
          </li>
          <li className="flex gap-3">
            <span
              className="mt-0.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase"
              style={{ background: "#FBF2E0", color: "#8a6313" }}
            >
              Disputed
            </span>
            <span>Whether the dropout data justifies a hard 85% cutoff.</span>
          </li>
          <li className="flex gap-3">
            <span
              className="mt-0.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase"
              style={{ background: "#F1EEFB", color: "#4b3fb3" }}
            >
              Values
            </span>
            <span>Whether attendance should ever be tied to exam eligibility at all.</span>
          </li>
        </ul>

        <p className="mt-6 text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
          Positions
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <PositionCard tag="Against" tagColor="#a83734" tagBg="#FDEDEC" stance="Too rigid for real circumstances" />
          <PositionCard tag="Conditional" tagColor="#8a6313" tagBg="#FBF2E0" stance="Support it, with exceptions" />
          <PositionCard tag="For" tagColor="#1f7a4a" tagBg="#EAF7EF" stance="Needed to fix dropout rates" />
        </div>
      </div>
    </figure>
  );
}