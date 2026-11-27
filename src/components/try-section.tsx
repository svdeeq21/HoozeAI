import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle, Play } from "lucide-react";
import { TryHooze } from "./try-hooze";
import { ScenarioDemo } from "./scripted-demo";

type Niche = {
  id: "realestate" | "restaurant" | "school" | "homeservices";
  name: string;
  problem: string;
  workflow: string[];
  note: string;
};

const NICHES: Niche[] = [
  {
    id: "realestate",
    name: "Real estate",
    problem:
      "Buyers message three agents at once. Whoever answers first and asks the right questions wins the viewing.",
    workflow: [
      "Enquiry answered from verified listings",
      "Budget, area and household qualified",
      "Viewing offered and confirmed, agent assigned",
    ],
    note: "Our most developed deployment. This demo runs on sample listings.",
  },
  {
    id: "restaurant",
    name: "Restaurants & catering",
    problem:
      "Menu and catering questions arrive at the busiest hours and go unanswered. Event leads go cold overnight.",
    workflow: [
      "Menu and pricing answered",
      "Event date, headcount, location and package captured",
      "Estimate given, edge cases handed to your events manager",
    ],
    note: "Illustrative. A live build would connect your real menu, prices and reservation calendar.",
  },
  {
    id: "school",
    name: "Schools & education",
    problem:
      "Admissions season floods the office with the same questions about fees, requirements and dates.",
    workflow: [
      "Fees and admission steps answered from your published information",
      "Class, start term and contact captured",
      "Tour or assessment booked, officer notified",
    ],
    note: "Illustrative. A live build would use your admissions policy, fee schedule and tour calendar.",
  },
  {
    id: "homeservices",
    name: "Trades & home services",
    problem:
      "You're on a job when the next customer messages, and by the time you reply they have called someone else.",
    workflow: [
      "Job, location and urgency captured, photo requested",
      "Call-out and listed rates explained, no invented quotes",
      "Inspection booked, technician confirms the window",
    ],
    note: "Illustrative. A live build would connect your price list and work calendar.",
  },
];

export function TryDemoSection() {
  const [id, setId] = useState<Niche["id"]>("restaurant");
  const [mode, setMode] = useState<"watch" | "live">("watch");
  const niche = NICHES.find((n) => n.id === id)!;

  useEffect(() => {
    const onPick = (e: Event) => {
      const next = (e as CustomEvent<string>).detail;
      if (NICHES.some((n) => n.id === next)) {
        setId(next as Niche["id"]);
        setMode("watch");
      }
    };
    window.addEventListener("hz-niche", onPick);
    return () => window.removeEventListener("hz-niche", onPick);
  }, []);

  return (
    <section
      id="demo"
      aria-labelledby="demo-title"
      className="section-y relative overflow-hidden border-t border-line"
    >
      <div
        aria-hidden
        className="gold-glow pointer-events-none absolute -right-40 top-40 h-[640px] w-[640px] opacity-60"
      />
      <div className="container-wrap relative">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow">Live demo</p>
            <h2 id="demo-title" className="h-section mt-6 text-ink">
              Watch it sell.{" "}
              <em className="text-gold pr-[0.06em]">Then try it yourself.</em>
            </h2>
            <p className="lede mt-6 max-w-2xl">
              Pick an industry. Watch a conversation build a lead record in real
              time, or type like a customer and talk to the live assistant.
            </p>
          </div>
          <div
            className="inline-flex w-full rounded-full border border-line-2 bg-surface/60 p-1 text-[14px] sm:w-auto"
            role="group"
            aria-label="Demo mode"
          >
            {(
              [
                ["watch", "Watch it run", Play],
                ["live", "Try it yourself", MessageCircle],
              ] as const
            ).map(([m, label, Icon]) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 transition-all duration-300 sm:flex-none ${mode === m ? "bg-ink text-bg shadow-[0_6px_20px_-8px_rgba(0,0,0,.8)]" : "text-muted hover:text-ink"}`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-12 -mx-[clamp(1.25rem,4vw,2.5rem)] sm:mx-0">
          <div
            role="tablist"
            aria-label="Demo industry"
            className="no-scrollbar flex snap-x gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,2.5rem)] sm:flex-wrap sm:px-0"
          >
            {NICHES.map((n) => {
              const on = n.id === id;
              return (
                <button
                  key={n.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setId(n.id);
                    setMode("watch");
                  }}
                  className={`min-h-11 shrink-0 snap-start rounded-full border px-5 text-[14px] transition-all duration-300 ${on ? "border-gold/60 bg-gold/10 text-ink" : "border-line-2 text-muted hover:border-line-2 hover:text-ink"}`}
                >
                  {n.name}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={id}
          className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] lg:gap-14 animate-[hz-fade_.5s_ease-out]"
        >
          <div className="lg:pt-4">
            <h3 className="font-serif text-[clamp(2rem,3vw,2.75rem)] leading-none tracking-tight">
              {niche.name}
            </h3>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              {niche.problem}
            </p>
            <ol className="mt-8 border-t border-line">
              {niche.workflow.map((w, i) => (
                <li
                  key={w}
                  className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-line py-4 text-[15px]"
                >
                  <span className="font-mono text-[12px] leading-6 text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-ink/90">{w}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[13px] leading-relaxed text-faint">
              {niche.note}
            </p>
            <a href="#brief" className="link-gold mt-4">
              Discuss {niche.name.toLowerCase()}{" "}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div>
            {mode === "watch" ? (
              <ScenarioDemo key={id} scenarioId={id} />
            ) : (
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[326px_minmax(0,1fr)] lg:gap-10">
                <TryHooze key={id} personaId={id} />
                <div className="lux-card p-6 sm:p-7">
                  <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold">
                    Live assistant
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">
                    Type like a real customer. This chat is answered by the live
                    assistant using{" "}
                    {id === "realestate"
                      ? "sample listings"
                      : "sample business information"}
                    , so it can occasionally be slow or wrong. It shows the
                    approach, not a real business.
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-line pt-6 text-[14px] text-ink/85">
                    {[
                      "Ask about prices, availability or options",
                      "Push back on the price",
                      "Change your mind halfway through",
                    ].map((t) => (
                      <li key={t} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
