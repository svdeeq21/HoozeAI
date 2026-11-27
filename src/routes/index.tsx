import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CalendarCheck,
  CalendarClock,
  Check,
  GraduationCap,
  Mail,
  Menu,
  MessageCircle,
  MessagesSquare,
  Play,
  Plus,
  Repeat,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  UserCheck,
  UtensilsCrossed,
  Wrench,
  X,
} from "lucide-react";

import {
  PhoneFrame,
  StatusBar,
  ChatListHeader,
  ChatRow,
  Wallpaper,
  HomeIndicator,
} from "../components/phone";
import { DemoPhone, RecordPanel, usePlayer } from "../components/scripted-demo";
import {
  Magnetic,
  Reveal,
  ScrollProgress,
  SmoothScroll,
  SplitWords,
  Spotlight,
} from "../components/motion";
import { TryDemoSection } from "../components/try-section";
import mark from "../assets/hooze-icon.png";
import {
  FAQS,
  SITE,
  SITE_URL,
  WA_LINK,
  faqJsonLd,
  ldScript,
  serviceJsonLd,
  waBrief,
} from "../lib/site";

export const Route = createFileRoute("/")({
  component: LandingPage,
  head: () => ({
    meta: [
      { title: SITE.title },
      { name: "description", content: SITE.description },
      { property: "og:title", content: SITE.title },
      { property: "og:description", content: SITE.ogDescription },
      { name: "twitter:title", content: SITE.title },
      { name: "twitter:description", content: SITE.ogDescription },
      ...(SITE_URL ? [{ property: "og:url", content: `${SITE_URL}/` }] : []),
    ],
    links: SITE_URL ? [{ rel: "canonical", href: `${SITE_URL}/` }] : [],
    scripts: [ldScript(serviceJsonLd()), ldScript(faqJsonLd())],
  }),
});

/* ---------- Shared bits ---------- */
function Gold({ children }: { children: ReactNode }) {
  return <em className="text-gold pr-[0.06em]">{children}</em>;
}

function SectionHeader({
  eyebrow,
  title,
  sub,
  center,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  center?: boolean;
  id?: string;
}) {
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 id={id} className="h-section mt-6 text-ink">
        {title}
      </h2>
      {sub && (
        <p className={`lede mt-6 max-w-2xl ${center ? "mx-auto" : ""}`}>
          {sub}
        </p>
      )}
    </Reveal>
  );
}

function Wordmark({ size = "md" }: { size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <span className="flex items-center gap-2.5">
      <img
        src={mark}
        alt=""
        width={249}
        height={249}
        className={lg ? "h-11 w-11" : "h-8 w-8"}
      />
      <span
        className={`font-serif leading-none tracking-tight text-ink ${lg ? "text-[34px]" : "text-[26px]"}`}
      >
        Hooze
      </span>
      <span
        className="grid h-[18px] place-items-center rounded-full px-1.5 font-mono text-[10px] font-medium tracking-wider text-[#17120a]"
        style={{ background: "var(--metal)" }}
      >
        AI
      </span>
    </span>
  );
}

const NAV_LINKS = [
  { href: "#system", label: "System" },
  { href: "#demo", label: "Live demo" },
  { href: "#industries", label: "Industries" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

/* ---------- Nav ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 320 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y <= 320) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("hz-scroll-lock", { detail: true }));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      window.dispatchEvent(
        new CustomEvent("hz-scroll-lock", { detail: false }),
      );
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${hidden && !open ? "-translate-y-full" : ""}`}
      >
        <div className="container-wrap pt-3 sm:pt-4">
          <nav
            aria-label="Main"
            className={`flex h-16 items-center justify-between rounded-full pl-4 pr-2 transition-all duration-500 sm:pl-5 ${scrolled ? "glass shadow-[0_20px_50px_-25px_rgba(0,0,0,.9)]" : "border border-transparent"}`}
          >
            <a href="#top" aria-label="Hooze AI — home" className="py-2">
              <Wordmark />
            </a>
            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="rounded-full px-4 py-2.5 text-[14px] text-muted transition-colors hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-1.5">
              <a
                href="#brief"
                className="btn-gold hidden !min-h-12 !px-5 !text-[14px] sm:inline-flex"
              >
                Book a walkthrough
              </a>
              <button
                className="grid h-12 w-12 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5 lg:hidden"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[80] flex flex-col bg-bg/95 backdrop-blur-xl lg:hidden"
        >
          <div className="container-wrap flex h-[76px] items-center justify-between pt-3">
            <Wordmark />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid h-12 w-12 place-items-center rounded-full border border-line-2 text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="container-wrap flex flex-1 flex-col justify-between overflow-y-auto pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-8">
            <ul className="border-t border-line">
              {NAV_LINKS.map((l, i) => (
                <li
                  key={l.href}
                  className="border-b border-line"
                  style={{
                    animation: `hz-sheet-in .6s ${80 + i * 50}ms var(--ease-lux) both`,
                  }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className="font-serif text-[2.4rem] leading-none tracking-tight text-ink">
                      {l.label}
                    </span>
                    <span className="font-mono text-[12px] text-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div
              className="mt-10 grid gap-3"
              style={{
                animation: "hz-sheet-in .6s 380ms var(--ease-lux) both",
              }}
            >
              <a
                href="#brief"
                onClick={() => setOpen(false)}
                className="btn-gold w-full"
              >
                Book a private walkthrough <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
              <p className="mt-3 text-center text-[13px] text-faint">
                {SITE.email} · {SITE.city}, Nigeria
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------- Hero ---------- */
function HeroDemo() {
  const p = usePlayer("realestate");
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
      <div
        aria-hidden
        className="gold-glow animate-glow pointer-events-none absolute left-1/2 top-[45%] h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2"
      />
      <div className="relative lg:ml-auto lg:w-[326px]">
        <DemoPhone p={p} />
      </div>
      <div className="relative z-10 mx-auto mt-6 hidden max-w-[380px] sm:block lg:absolute lg:bottom-16 lg:-left-6 lg:mt-0 lg:w-[250px] xl:-left-12">
        <div className="lg:animate-float">
          <RecordPanel p={p} variant="float" />
        </div>
      </div>
      <p className="relative mt-5 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-faint lg:text-right">
        Illustrative conversation · sample listings
      </p>
    </div>
  );
}

function Hero() {
  const proof = [
    "Replies in seconds, 24/7",
    "Runs on your own number",
    "Hands off to your team with context",
  ];
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-[var(--section-y)] pt-[calc(76px+clamp(2.5rem,7vw,6rem))]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent_75%)]" />
        <div className="gold-glow absolute -left-72 top-[30%] h-[560px] w-[560px] opacity-40" />
      </div>

      <div className="container-wrap relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-8">
        <div>
          <div className="load-up">
            <p className="eyebrow">AI Sales OS for WhatsApp</p>
          </div>
          <h1 id="hero-title" className="h-hero mt-7 text-ink">
            <SplitWords
              immediate
              text="Your WhatsApp, run like a"
              delay={120}
            />{" "}
            <SplitWords
              immediate
              text="world-class sales team."
              wordClassName="text-gold italic pr-[0.04em]"
              delay={420}
            />
          </h1>
          <div className="load-up" style={{ animationDelay: "550ms" }}>
            <p className="lede mt-8 max-w-[38rem]">
              Hooze is the{" "}
              <strong className="font-medium text-ink">
                AI sales operating system for WhatsApp-first businesses
              </strong>
              . It answers every enquiry in seconds, qualifies buyers, books the
              next step and follows up, on your own WhatsApp Business number.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#brief" className="btn-gold">
                Book a private walkthrough <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#demo" className="btn-ghost">
                <Play className="h-3.5 w-3.5 fill-current" /> Watch it work
              </a>
            </div>
            <ul className="mt-10 grid gap-3 text-[14px] text-muted sm:flex sm:flex-wrap sm:gap-x-7">
              {proof.map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="grid h-5 w-5 place-items-center rounded-full border border-gold/40 bg-gold/10">
                    <Check className="h-3 w-3 text-gold" strokeWidth={2.5} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="load-up" style={{ animationDelay: "700ms" }}>
          <HeroDemo />
        </div>
      </div>
    </section>
  );
}

/* ---------- Marquee ---------- */
const MARQUEE = [
  "Real estate",
  "Restaurants & catering",
  "Schools & admissions",
  "Clinics & health",
  "Retail & fashion",
  "Home services",
  "Salons & studios",
  "Professional services",
];

function Marquee() {
  return (
    <section
      aria-label="Industries Hooze is built for"
      className="border-y border-line bg-bg-2/60"
    >
      <div className="container-wrap flex flex-col gap-4 py-7 md:flex-row md:items-center md:gap-10">
        <p className="eyebrow-plain shrink-0 text-center md:text-left">
          Built for businesses
          <br className="hidden md:block" /> that sell on WhatsApp
        </p>
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <ul className="animate-marquee flex w-max items-center">
            {[...MARQUEE, ...MARQUEE].map((it, i) => (
              <li
                key={i}
                aria-hidden={i >= MARQUEE.length || undefined}
                className="flex items-center whitespace-nowrap font-serif text-[1.65rem] italic text-ink/75"
              >
                {it}
                <span
                  className="mx-8 text-[10px] not-italic text-gold"
                  aria-hidden
                >
                  ◆
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Problem ---------- */
function Problem() {
  const inquiries = [
    {
      name: "Martin",
      time: "08:12",
      preview: "Good morning, do you still have this in stock?",
      tone: "#5B4B8A",
    },
    {
      name: "Sarah",
      time: "09:47",
      preview: "Please how much for the full package?",
      tone: "#3A6B7A",
    },
    {
      name: "Paul",
      time: "11:23",
      preview: "Can I book for this weekend?",
      tone: "#6B5335",
    },
    {
      name: "Adeyemi",
      time: "13:05",
      preview: "Still waiting for a reply 🙏",
      tone: "#4A6B4A",
    },
    {
      name: "Ngozi",
      time: "16:41",
      preview: "It's fine, I've gone with someone else.",
      tone: "#7A4A5A",
    },
  ];
  const [count, setCount] = useState(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(inquiries.length);
      return;
    }
    const id = setInterval(
      () => setCount((c) => (c >= inquiries.length ? 1 : c + 1)),
      1500,
    );
    return () => clearInterval(id);
  }, [inquiries.length]);
  const shown = inquiries.slice(0, count);

  const pains = [
    [
      "You reply at 11 PM, when it's already over.",
      "By the time someone gets back to the phone, the customer has spoken to two competitors and bought from one of them.",
    ],
    [
      "Your team chases people who were never buying.",
      "Nobody asked the qualifying questions up front, so half the calls, visits and quotes are wasted effort.",
    ],
    [
      "Nobody knows where the enquiries went.",
      "They live in one person's phone. When that person travels, resigns or forgets, the pipeline goes with them.",
    ],
  ];

  return (
    <section aria-labelledby="problem-title" className="section-y relative">
      <div className="container-wrap grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_380px] lg:grid-rows-[auto_1fr] lg:gap-x-24 lg:gap-y-12">
        <SectionHeader
          id="problem-title"
          eyebrow="The problem"
          title={
            <>
              Your inbox is full of people who <Gold>were</Gold> ready to buy.
            </>
          }
          sub="Customers message three businesses at once and go with whoever answers first, and asks the right questions."
        />

        <Reveal
          delay={120}
          className="mx-auto w-full max-w-[340px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center"
        >
          <PhoneFrame>
            <StatusBar time="16:52" />
            <ChatListHeader unread={shown.length} />
            <Wallpaper>
              <div className="h-[400px] overflow-hidden px-1">
                {shown.map((c) => (
                  <ChatRow
                    key={c.name}
                    name={c.name}
                    preview={c.preview}
                    time={c.time}
                    unread={1}
                    tone={c.tone}
                  />
                ))}
                {count >= inquiries.length && (
                  <p className="pt-3 text-center text-[11px] text-red">
                    5 enquiries. 0 replies. 0 sales.
                  </p>
                )}
              </div>
              <HomeIndicator />
            </Wallpaper>
          </PhoneFrame>
          <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
            Illustrative inbox
          </p>
        </Reveal>

        <ol className="border-t border-line">
          {pains.map(([t, b], i) => (
            <Reveal
              as="li"
              key={t}
              delay={i * 90}
              className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-7 sm:grid-cols-[4rem_1fr]"
            >
              <span className="font-serif text-[2rem] leading-none text-gold/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-serif text-[1.6rem] leading-[1.15] tracking-tight text-ink sm:text-[1.85rem]">
                  {t}
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                  {b}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- System (bento) ---------- */
function MiniFrame({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg/70 text-[13px] shadow-[0_1px_0_0_rgba(255,255,255,.03)_inset]">
      {children}
    </div>
  );
}

function BentoCard({
  icon: Icon,
  kicker,
  title,
  body,
  children,
  className = "",
  delay = 0,
}: {
  icon: typeof Sparkles;
  kicker: string;
  title: string;
  body: string;
  children?: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className={`lux-card flex w-[86%] shrink-0 snap-center flex-col p-6 sm:w-[60%] sm:p-8 md:w-auto ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 bg-gold/[0.07]">
          <Icon className="h-[18px] w-[18px] text-gold" strokeWidth={1.5} />
        </span>
        <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
          {kicker}
        </span>
      </div>
      <h3 className="mt-6 font-serif text-[1.85rem] leading-[1.08] tracking-tight text-ink sm:text-[2.1rem]">
        {title}
      </h3>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
        {body}
      </p>
      {children && <div className="mt-auto pt-8">{children}</div>}
    </Reveal>
  );
}

function System() {
  return (
    <section
      id="system"
      aria-labelledby="system-title"
      className="section-y relative border-t border-line bg-bg-2"
    >
      <div className="container-wrap">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] lg:items-end">
          <SectionHeader
            id="system-title"
            eyebrow="The Hooze system"
            title={
              <>
                One operating system for every conversation that could become{" "}
                <Gold>revenue.</Gold>
              </>
            }
          />
          <Reveal delay={120}>
            <p className="lede max-w-md lg:ml-auto">
              Not a generic chatbot. A sales system configured around one
              business, yours, that works the way your best salesperson does.
            </p>
          </Reveal>
        </div>

        <div className="no-scrollbar -mx-[clamp(1.25rem,4vw,2.5rem)] mt-14 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[clamp(1.25rem,4vw,2.5rem)] pb-2 md:mx-0 md:mt-16 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-6">
          <BentoCard
            className="md:col-span-2 lg:col-span-4"
            icon={MessagesSquare}
            kicker="Instant replies"
            title="Answers in seconds, from your real prices and policies."
            body="Listings, menus, fee schedules and payment plans, answered in your tone, day or night. It never invents an answer. Anything outside its brief goes to a person."
          >
            <MiniFrame>
              <div className="space-y-2.5 p-4">
                <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-surface-2 px-3.5 py-2.5 text-ink/90">
                  How much is the 3-bed in Wuse 2? Is it serviced?
                </div>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm border border-gold/25 bg-gold/[0.09] px-3.5 py-2.5 text-ink">
                  Yes, fully serviced. ₦6.5m a year plus ₦900k service charge.
                  Are you moving in alone or with family?
                </div>
                <p className="flex items-center justify-end gap-1.5 pt-1 font-mono text-[11px] uppercase tracking-wider text-faint">
                  <Sparkles className="h-3 w-3 text-gold" /> Answered from
                  verified listing
                </p>
              </div>
            </MiniFrame>
          </BentoCard>

          <BentoCard
            className="lg:col-span-2"
            delay={80}
            icon={UserCheck}
            kicker="Qualification"
            title="Every enquiry becomes a lead record."
            body="Need, budget, timeline and seriousness, asked up front, the way your best person would."
          >
            <MiniFrame>
              <dl className="divide-y divide-line">
                {[
                  ["Need", "3-bed, Wuse 2"],
                  ["Budget", "Up to ₦7m / yr"],
                  ["Timeline", "Within 3 months"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="grid grid-cols-[5rem_1fr] gap-3 px-4 py-2.5"
                  >
                    <dt className="text-muted">{k}</dt>
                    <dd className="text-ink">{v}</dd>
                  </div>
                ))}
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-muted">Status</span>
                  <span className="rounded-full border border-green/30 bg-green/10 px-2.5 py-0.5 text-[12px] text-green">
                    Qualified
                  </span>
                </div>
              </dl>
            </MiniFrame>
          </BentoCard>

          <BentoCard
            className="lg:col-span-2"
            icon={Repeat}
            kicker="Follow-up"
            title="Quiet leads get a structured sequence."
            body="Follow-ups over days, not one midnight 'still interested?'. They stop the moment a customer replies or opts out."
          >
            <MiniFrame>
              <ul className="divide-y divide-line">
                {[
                  ["Enquiry A", "Reminder 1 sent", "text-muted"],
                  ["Enquiry B", "Due tomorrow", "text-gold"],
                  ["Enquiry C", "Replied → team", "text-green"],
                ].map(([n, st, c]) => (
                  <li
                    key={n}
                    className="flex items-center justify-between gap-3 px-4 py-2.5"
                  >
                    <span className="text-ink">{n}</span>
                    <span className={`text-[12px] ${c}`}>{st}</span>
                  </li>
                ))}
              </ul>
            </MiniFrame>
          </BentoCard>

          <BentoCard
            className="lg:col-span-2"
            delay={80}
            icon={CalendarCheck}
            kicker="Bookings & orders"
            title="The next step is already on the calendar."
            body="Inspections, tables, consultations or jobs, offered from your real availability, then confirmed and reminded."
          >
            <MiniFrame>
              <ul className="divide-y divide-line">
                {[
                  ["Mon 10:00", "Consultation"],
                  ["Wed 14:30", "Site inspection"],
                  ["Sat 11:00", "Viewing"],
                ].map(([t, w]) => (
                  <li
                    key={t}
                    className="grid grid-cols-[5.25rem_1fr_auto] items-center gap-3 px-4 py-2.5"
                  >
                    <span className="font-mono text-[12px] text-muted">
                      {t}
                    </span>
                    <span className="text-ink">{w}</span>
                    <Check className="h-3.5 w-3.5 text-green" />
                  </li>
                ))}
              </ul>
            </MiniFrame>
          </BentoCard>

          <BentoCard
            className="lg:col-span-2"
            delay={160}
            icon={UserCheck}
            kicker="Human handoff"
            title="Your team steps in with full context."
            body="When a conversation needs a person, it hands over with the chat and lead record attached. Anyone can take over any chat."
          >
            <MiniFrame>
              <div className="flex items-center gap-3 px-4 py-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface-2 font-medium text-ink">
                  SA
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-ink">Sales team · taking over</p>
                  <p className="truncate text-[12px] text-muted">
                    Chat history + lead record attached
                  </p>
                </div>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping-soft absolute inset-0 rounded-full bg-green" />
                  <span className="relative h-2 w-2 rounded-full bg-green" />
                </span>
              </div>
            </MiniFrame>
          </BentoCard>
        </div>
        <p className="mt-4 flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-faint md:hidden">
          Swipe to explore <ArrowRight className="h-3 w-3" />
        </p>
        <Reveal className="lux-card mt-4 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:items-center">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
                Configured, not installed
              </p>
              <h3 className="mt-4 font-serif text-[1.85rem] leading-[1.08] tracking-tight sm:text-[2.1rem]">
                Built around <Gold>your</Gold> business.
              </h3>
            </div>
            <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
              {[
                [
                  "Your knowledge",
                  "Real prices, availability and policies, and the way your best person actually sells.",
                ],
                [
                  "Your tools",
                  "WhatsApp Business, calendars, spreadsheets or CRM. Work lands where your team already is.",
                ],
                [
                  "Your rules",
                  "What it may promise, what it must never say, and when to escalate, agreed in plain language.",
                ],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-gold/25 pt-4">
                  <dt className="text-[15px] font-medium text-ink">{k}</dt>
                  <dd className="mt-2 text-[14px] leading-relaxed text-muted">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
        <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
          Interface previews are illustrative
        </p>
      </div>
    </section>
  );
}

/* ---------- Industries ---------- */
type Industry = {
  name: string;
  icon: typeof ShoppingBag;
  tagline: string;
  outcome: string;
  demo?: string;
};

const INDUSTRIES: Industry[] = [
  {
    name: "Real estate",
    icon: Building2,
    tagline: "Listing enquiries, buyer qualification, inspection booking.",
    outcome:
      "Only qualified buyers reach your agents, and inspections are booked for them.",
    demo: "realestate",
  },
  {
    name: "Restaurants & catering",
    icon: UtensilsCrossed,
    tagline: "Menus, orders, catering quotes, reservations.",
    outcome:
      "Fewer missed orders at rush hour, and event leads that don't go cold overnight.",
    demo: "restaurant",
  },
  {
    name: "Schools & education",
    icon: GraduationCap,
    tagline: "Admissions, fees, application steps, school tours.",
    outcome:
      "Parents get accurate answers at any hour, and admin handles only the cases that need them.",
    demo: "school",
  },
  {
    name: "Trades & home services",
    icon: Wrench,
    tagline: "Quote requests, job details, scheduling, follow-ups.",
    outcome: "Quote requests answered while you're still on the job.",
    demo: "homeservices",
  },
  {
    name: "Retail & commerce",
    icon: ShoppingBag,
    tagline: "Product questions, availability, order capture, delivery.",
    outcome:
      "Every product question answered, and orders captured after closing time.",
  },
  {
    name: "Clinics & health",
    icon: Stethoscope,
    tagline: "Service info, appointment requests, reminders.",
    outcome:
      "A calmer front desk and fewer no-shows. Anything clinical always goes to staff.",
  },
  {
    name: "Salons & studios",
    icon: CalendarClock,
    tagline: "Bookings, reschedules, reminders, rebooking.",
    outcome: "A fuller calendar with less back-and-forth.",
  },
  {
    name: "Professional services",
    icon: Briefcase,
    tagline: "Client intake, scoping questions, consultations.",
    outcome:
      "First meetings that start prepared, with time-wasters filtered out.",
  },
];

function Industries() {
  const openDemo = (id: string) => {
    window.dispatchEvent(new CustomEvent("hz-niche", { detail: id }));
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="section-y border-t border-line"
    >
      <div className="container-wrap">
        <SectionHeader
          id="industries-title"
          eyebrow="Industries"
          title={
            <>
              Shaped to how <Gold>your</Gold> business sells.
            </>
          }
          sub="One system, configured per industry. Real estate is our most developed deployment. For every other industry, we'll tell you on the call exactly what's ready and what we'd build with you."
        />
        <ul className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind, i) => {
            const inner = (
              <>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line-2 transition-colors duration-300 group-hover:border-gold/50">
                  <ind.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col sm:mt-8">
                  <span className="font-serif text-[1.55rem] leading-tight tracking-tight text-ink">
                    {ind.name}
                  </span>
                  <span className="mt-1.5 text-[14px] leading-relaxed text-muted">
                    {ind.tagline}
                  </span>
                  <span className="mt-4 hidden border-t border-line pt-4 text-[14px] leading-relaxed text-ink/75 sm:block">
                    {ind.outcome}
                  </span>
                  <span className="mt-auto hidden items-center gap-1.5 pt-6 text-[14px] font-medium text-gold sm:inline-flex">
                    {ind.demo ? "Watch the demo" : "Discuss your setup"}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </span>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 self-center text-gold sm:hidden"
                  aria-hidden
                />
              </>
            );
            const cls =
              "lux-card group flex h-full w-full items-start gap-4 p-5 text-left transition-transform duration-500 hover:-translate-y-1 sm:flex-col sm:gap-0 sm:p-7";
            return (
              <Reveal as="li" key={ind.name} delay={(i % 4) * 70}>
                {ind.demo ? (
                  <button
                    type="button"
                    className={cls}
                    onClick={() => openDemo(ind.demo!)}
                    aria-label={`${ind.name}: watch the demo`}
                  >
                    {inner}
                  </button>
                ) : (
                  <a
                    href="#brief"
                    className={cls}
                    aria-label={`${ind.name}: discuss your setup`}
                  >
                    {inner}
                  </a>
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Process ---------- */
function Process() {
  const steps = [
    [
      "Discovery",
      "One working session on your services, prices, policies, the questions your best person asks, and the workflow you want off your plate.",
    ],
    [
      "Workflow mapping",
      "Every enquiry type, rule and handoff point is written down and agreed with you before anything is configured.",
    ],
    [
      "Build & test",
      "Connected to your WhatsApp Business number and tools, then tested against your last month of real enquiries before it talks to anyone.",
    ],
    [
      "Go live",
      "We watch the first weeks of live conversations with you and correct anything it handles badly.",
    ],
    [
      "Keep improving",
      "As your prices, services and policies change, the system is updated and the conversation keeps being tuned.",
    ],
  ];
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="section-y border-t border-line bg-bg-2"
    >
      <div className="container-wrap grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            id="process-title"
            eyebrow="How we work"
            title={
              <>
                White-glove, from kickoff <Gold>to live.</Gold>
              </>
            }
            sub="Nothing for your team to install or learn. We build it around your business, prove it on your real conversations, then stay on to tune it."
          />
          <Reveal delay={150}>
            <a href="#brief" className="link-gold mt-6">
              Start with a discovery call <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
        <ol className="border-t border-line">
          {steps.map(([title, body], i) => (
            <Reveal
              as="li"
              key={title}
              delay={i * 60}
              className="group grid grid-cols-[3.5rem_1fr] gap-5 border-b border-line py-8 sm:grid-cols-[5rem_1fr] sm:py-10"
            >
              <span className="text-gold font-serif text-[2.6rem] leading-none sm:text-[3.4rem]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-[1.25rem] font-medium tracking-tight text-ink">
                  {title}
                </h3>
                <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-muted">
                  {body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Pricing ---------- */
function Pricing() {
  const build = [
    "Discovery & workflow mapping",
    "Training on your business knowledge",
    "WhatsApp Business API on your number",
    "Qualification, booking & follow-up flows",
    "Team dashboard",
    "First weeks of live tuning",
  ];
  const retainer = [
    "Hosting, model & API costs",
    "Updates as your business changes",
    "Ongoing conversation tuning",
  ];
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="section-y relative overflow-hidden border-t border-line"
    >
      <div
        aria-hidden
        className="gold-glow pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[1000px] -translate-x-1/2 -translate-y-1/3 opacity-60"
      />
      <div className="container-wrap relative">
        <SectionHeader
          center
          id="pricing-title"
          eyebrow="Investment"
          title={
            <>
              One build. <Gold>One yearly retainer.</Gold>
            </>
          }
          sub="Implementation is priced once, scoped to your enquiry volume and the systems we connect. The retainer keeps it running and improving."
        />

        <Reveal className="relative mx-auto mt-16 max-w-5xl">
          <div
            aria-hidden
            className="absolute -inset-px rounded-[calc(var(--radius-xl)+1px)] opacity-70"
            style={{ background: "var(--metal)" }}
          />
          <div className="lux-card relative grid grid-cols-1 !border-0 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <div className="p-7 sm:p-10 lg:p-12">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
                Build & first year
              </p>
              <p className="mt-4 font-serif text-[3.5rem] leading-none tracking-tight sm:text-[4.75rem]">
                <span className="text-[0.45em] align-top text-muted">
                  From{" "}
                </span>
                <span className="text-gold">₦1.5M</span>
              </p>
              <ul className="mt-9 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-x-6">
                {build.map((b) => (
                  <li
                    key={b}
                    className="flex gap-3 text-[14px] leading-snug text-ink/85"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      strokeWidth={2}
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col border-t border-line bg-ink/[0.02] p-7 sm:p-10 md:border-l md:border-t-0 lg:p-12">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
                From year two
              </p>
              <p className="mt-4 font-serif text-[2.6rem] leading-none tracking-tight">
                ₦500k<span className="text-[0.5em] text-muted"> / year</span>
              </p>
              <ul className="mt-7 space-y-3.5">
                {retainer.map((r) => (
                  <li
                    key={r}
                    className="flex gap-3 text-[14px] leading-snug text-ink/85"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      strokeWidth={2}
                    />
                    {r}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <a href="#brief" className="btn-gold w-full">
                  Get your fixed quote <ArrowRight className="h-4 w-4" />
                </a>
                <p className="mt-4 text-center text-[13px] leading-relaxed text-muted">
                  The final number depends on enquiry volume, workflows and
                  integrations. We take a small number of builds at a time.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Our standard ---------- */
function Standard() {
  const pledges = [
    [
      "Your inbox, audited first",
      "On the call we open your WhatsApp inbox with you, count the enquiries that went unanswered last month, and show a live assistant answering questions about your business before you pay anything.",
    ],
    [
      "Nothing invented",
      "No borrowed logos, stock testimonials or dashboards that never existed. Every demo on this page is labelled and runs on sample data.",
    ],
    [
      "Results, only when verified",
      "We publish client results only when they're real and approved by the client. If your numbers don't justify the build, we'll tell you so on the call.",
    ],
  ];
  return (
    <section
      id="standard"
      aria-labelledby="standard-title"
      className="section-y border-t border-line bg-bg-2"
    >
      <div className="container-wrap">
        <SectionHeader
          id="standard-title"
          eyebrow="Our standard"
          title={
            <>
              Proof you can check. <Gold>Never claims you can't.</Gold>
            </>
          }
        />
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {pledges.map(([t, b], i) => (
            <Reveal
              key={t}
              delay={i * 90}
              className="border-t border-gold/30 pt-6"
            >
              <p className="font-mono text-[12px] text-gold">
                {["I", "II", "III"][i]}
              </p>
              <h3 className="mt-4 font-serif text-[1.8rem] leading-tight tracking-tight">
                {t}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{b}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="section-y border-t border-line"
    >
      <div className="container-wrap grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            id="faq-title"
            eyebrow="FAQ"
            title={
              <>
                Straight <Gold>answers.</Gold>
              </>
            }
            sub="The questions owners ask before they commit."
          />
          <Reveal delay={150}>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="link-gold mt-6"
            >
              Ask us anything on WhatsApp <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
        <div className="border-t border-line">
          {FAQS.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className="border-b border-line">
                <h3>
                  <button
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span
                      className={`text-[17px] font-medium leading-snug transition-colors sm:text-[18px] ${isOpen ? "text-ink" : "text-ink/85"}`}
                    >
                      {it.q}
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ${isOpen ? "rotate-45 border-gold/50 bg-gold/10 text-gold" : "border-line-2 text-muted"}`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 pr-12 text-[15px] leading-relaxed text-muted">
                      {it.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Brief (conversion) ---------- */
function Brief() {
  const [business, setBusiness] = useState("");
  const [workflow, setWorkflow] = useState("");
  const [tried, setTried] = useState(false);
  const bErr =
    business.trim().length < 3 ? "Tell us what your business does." : "";
  const wErr =
    workflow.trim().length < 10
      ? "Describe the workflow in a sentence or two."
      : "";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (bErr || wErr) {
      document
        .getElementById(bErr ? "brief-business" : "brief-workflow")
        ?.focus();
      return;
    }
    window.open(
      waBrief(business.trim(), workflow.trim()),
      "_blank",
      "noopener,noreferrer",
    );
  }

  const field =
    "mt-2.5 w-full rounded-xl border bg-bg/70 px-4 py-3.5 text-[16px] text-ink placeholder:text-faint outline-none transition-colors focus-visible:border-gold/60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/10";

  return (
    <section
      id="brief"
      aria-labelledby="brief-title"
      className="section-y relative overflow-hidden border-t border-line"
    >
      <div
        aria-hidden
        className="gold-glow animate-glow pointer-events-none absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2"
      />
      <div className="container-wrap relative max-w-6xl">
        <Reveal className="lux-card grid grid-cols-1 gap-12 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:p-16">
          <div className="flex flex-col">
            <p className="eyebrow">Start here</p>
            <h2
              id="brief-title"
              className="h-section mt-6 !text-[clamp(2.25rem,3.6vw+0.75rem,3.75rem)]"
            >
              Tell us the workflow <Gold>you want off your plate.</Gold>
            </h2>
            <p className="lede mt-6 max-w-md !text-[17px]">
              Two fields. It opens WhatsApp with your brief already written, and
              a real person replies with an honest answer on fit.
            </p>
            <ul className="mt-10 space-y-1 border-t border-line pt-6">
              <li>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-3 text-[15px] text-ink/85 hover:text-ink"
                >
                  <MessageCircle className="h-4 w-4 text-gold" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex min-h-11 items-center gap-3 text-[15px] text-ink/85 hover:text-ink"
                >
                  <Mail className="h-4 w-4 text-gold" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <form
            noValidate
            onSubmit={submit}
            className="grid content-start gap-6"
          >
            <div>
              <label htmlFor="brief-business" className="eyebrow-plain">
                Your business
              </label>
              <input
                id="brief-business"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
                maxLength={120}
                autoComplete="organization"
                placeholder="e.g. a real estate developer in Abuja"
                aria-invalid={tried && !!bErr}
                aria-describedby={
                  tried && bErr ? "brief-business-err" : undefined
                }
                className={`${field} ${tried && bErr ? "border-red/60" : "border-line-2"}`}
              />
              {tried && bErr && (
                <p
                  id="brief-business-err"
                  className="mt-2 text-[13px] text-red"
                >
                  {bErr}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="brief-workflow" className="eyebrow-plain">
                The workflow you'd like to improve
              </label>
              <textarea
                id="brief-workflow"
                value={workflow}
                onChange={(e) => setWorkflow(e.target.value)}
                maxLength={600}
                rows={5}
                placeholder="e.g. buyers message us on WhatsApp and nobody qualifies them before inspections"
                aria-invalid={tried && !!wErr}
                aria-describedby={
                  tried && wErr ? "brief-workflow-err" : undefined
                }
                className={`${field} resize-none ${tried && wErr ? "border-red/60" : "border-line-2"}`}
              />
              {tried && wErr && (
                <p
                  id="brief-workflow-err"
                  className="mt-2 text-[13px] text-red"
                >
                  {wErr}
                </p>
              )}
            </div>
            <div>
              <button type="submit" className="btn-gold w-full">
                <MessageCircle className="h-4 w-4" /> Send my brief on WhatsApp
              </button>
              <p className="mt-3 text-center text-[13px] text-faint">
                Opens WhatsApp. Nothing is sent until you press send there.
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  const cols: [string, [string, string][]][] = [
    [
      "Product",
      [
        ["#system", "The system"],
        ["#demo", "Live demo"],
        ["#industries", "Industries"],
        ["#pricing", "Pricing"],
      ],
    ],
    [
      "Company",
      [
        ["#process", "How we work"],
        ["#standard", "Our standard"],
        ["#faq", "FAQ"],
        ["#brief", "Start a project"],
      ],
    ],
  ];
  return (
    <footer className="relative overflow-hidden border-t border-line pb-28 pt-20 md:pb-10">
      <div className="container-wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 lg:col-span-1">
            <Wordmark size="lg" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-muted">
              {SITE.tagline}.
            </p>
            <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.16em] text-faint">
              {SITE.city}, Nigeria
            </p>
          </div>
          {cols.map(([h, links]) => (
            <nav key={h} aria-label={h}>
              <p className="eyebrow-plain">{h}</p>
              <ul className="mt-4">
                {links.map(([href, label]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="flex min-h-11 items-center text-[15px] text-ink/80 transition-colors hover:text-gold"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 lg:col-span-1">
            <p className="eyebrow-plain">Contact</p>
            <ul className="mt-4">
              <li>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-2.5 text-[15px] text-ink/80 hover:text-gold"
                >
                  <MessageCircle className="h-4 w-4 text-gold" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex min-h-11 items-center gap-2.5 break-all text-[15px] text-ink/80 hover:text-gold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline mt-16" />
        <div className="flex flex-col gap-3 pt-6 text-[13px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Hooze AI. All rights reserved.</p>
          <p>Demos on this page use sample data.</p>
        </div>
      </div>
      <p
        aria-hidden
        className="pointer-events-none mt-10 select-none text-center font-serif text-[26vw] leading-[0.75] tracking-tight text-transparent"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(210,174,114,.24), rgba(210,174,114,0) 85%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        Hooze
      </p>
    </footer>
  );
}

/* ---------- Mobile sticky CTA ---------- */
function MobileCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const visible = new Set<Element>();
    const update = () =>
      setShow(window.scrollY > window.innerHeight * 0.9 && visible.size === 0);
    const brief = document.getElementById("brief");
    const footer = document.querySelector("footer");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      update();
    });
    if (brief) io.observe(brief);
    if (footer) io.observe(footer);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)] md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"}`}
      aria-hidden={!show}
    >
      <div className="glass flex items-center gap-3 rounded-full p-1.5 pl-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,.9)]">
        <p className="flex-1 text-[13px] leading-tight text-muted">
          See Hooze on <span className="text-ink">your</span> business
        </p>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          className="btn-gold !min-h-11 !px-5 !text-[14px]"
        >
          <MessageCircle className="h-4 w-4" /> Chat now
        </a>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
function LandingPage() {
  return (
    <div className="grain min-h-screen overflow-x-clip bg-bg text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <ScrollProgress />
      <Magnetic />
      <Spotlight />
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Problem />
        <System />
        <TryDemoSection />
        <Industries />
        <Process />
        <Pricing />
        <Standard />
        <Faq />
        <Brief />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  );
}
