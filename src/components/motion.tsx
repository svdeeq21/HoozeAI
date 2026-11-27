import { useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Inertial smooth scrolling (off for reduced-motion). Also smooth-scrolls #anchors. */
export function SmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -72 } });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const lock = (e: Event) =>
      (e as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start();
    window.addEventListener("hz-scroll-lock", lock);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hz-scroll-lock", lock);
      lenis.destroy();
    };
  }, []);
  return null;
}

/** Hairline reading-progress bar. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current)
        ref.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-px"
    >
      <div
        ref={ref}
        className="h-full origin-left bg-[linear-gradient(90deg,var(--gold-lo),var(--gold-hi))]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

/** Headline that rises word by word from a mask when it enters view. */
export function SplitWords({
  text,
  className = "",
  wordClassName = "",
  delay = 0,
  immediate = false,
}: {
  text: string;
  className?: string;
  /** applied to each word (use for gradient text, which can't cross transformed children) */
  wordClassName?: string;
  delay?: number;
  /** above the fold: animate with CSS on first paint instead of waiting for JS */
  immediate?: boolean;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (reducedMotion()) {
      setOn(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setOn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i, all) => (
        <span key={i} aria-hidden>
          <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.04em] -mr-[0.04em]">
            <span
              className={
                immediate
                  ? `word-rise inline-block ${wordClassName}`
                  : `inline-block transition-transform duration-[1000ms] ease-[cubic-bezier(.2,.8,.2,1)] ${wordClassName}`
              }
              style={
                immediate
                  ? { animationDelay: `${delay + i * 60}ms` }
                  : {
                      transform: on ? "none" : "translateY(112%)",
                      transitionDelay: `${delay + i * 60}ms`,
                    }
              }
            >
              {w}
            </span>
          </span>
          {i < all.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

/** Pointer-reactive dot field. Cheap canvas, paused offscreen, static for reduced motion / touch. */
export function DotField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const c = ref.current;
    const host = c?.parentElement;
    if (!c || !host) return;
    const ctx = c.getContext("2d")!;
    const GAP = 34;
    let w = 0,
      h = 0,
      dpr = 1,
      raf = 0,
      visible = true;
    const mouse = { x: -999, y: -999 };
    const animate =
      !reducedMotion() && window.matchMedia("(pointer: fine)").matches;
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = w + "px";
      c.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let x = GAP / 2; x < w; x += GAP)
        for (let y = GAP / 2; y < h; y += GAP) {
          const dx = x - mouse.x,
            dy = y - mouse.y,
            d = Math.hypot(dx, dy),
            R = 150;
          const k = d < R ? 1 - d / R : 0;
          const px = x + (d ? (dx / d) * k * 9 : 0),
            py = y + (d ? (dy / d) * k * 9 : 0);
          ctx.fillStyle =
            k > 0.02
              ? `rgba(214,176,114,${0.16 + k * 0.6})`
              : "rgba(243,238,229,0.07)";
          ctx.beginPath();
          ctx.arc(px, py, 1.1 + k * 1.6, 0, 6.283);
          ctx.fill();
        }
      if (animate && visible) raf = requestAnimationFrame(draw);
    };
    size();
    draw();
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const leave = () => {
      mouse.x = mouse.y = -999;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible && animate) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(host);
    window.addEventListener("resize", size);
    if (animate) {
      host.addEventListener("pointermove", move);
      host.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", size);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
    />
  );
}

/** Subtle magnetic pull on primary buttons. */
export function Magnetic() {
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia("(pointer: fine)").matches)
      return;
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.(
        ".btn-gold",
      ) as HTMLElement | null;
      document
        .querySelectorAll<HTMLElement>(".btn-gold[data-mag]")
        .forEach((b) => {
          if (b !== el) {
            b.style.transform = "";
            b.removeAttribute("data-mag");
          }
        });
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.setAttribute("data-mag", "1");
      el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.1}px, ${(e.clientY - (r.top + r.height / 2)) * 0.18}px)`;
    };
    document.addEventListener("pointermove", move);
    return () => document.removeEventListener("pointermove", move);
  }, []);
  return null;
}

/** Cursor spotlight on .lux-card surfaces (sets --mx/--my). Fine pointers only. */
export function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.(
        ".lux-card",
      ) as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);
  return null;
}

/** Fade / rise / un-blur when scrolled into view. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "header" | "li";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion()) {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag
      ref={ref as never}
      className={`reveal ${inView ? "in" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
