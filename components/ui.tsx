"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { TransitionLink } from "./Wipe";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- Scroll reveal ---------- */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "p";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

/* ---------- Count-up number ---------- */
export function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    let raf = 0;
    let t0: number | null = null;
    const dur = 1100;
    const step = (t: number) => {
      if (t0 === null) t0 = t;
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className={className}>
      {val.toLocaleString("en-US")}
    </span>
  );
}

/* ---------- Magnetic hover ---------- */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || !window.matchMedia("(pointer:fine)").matches) return;
    const target = el.firstElementChild as HTMLElement | null;
    if (!target) return;
    const move = (e: PointerEvent) => {
      const r = target.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.18;
      const y = (e.clientY - r.top - r.height / 2) * 0.3;
      target.style.transform = `translate(${x}px, ${y}px)`;
    };
    const leave = () => {
      target.style.transform = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [reduce]);

  return (
    <div ref={ref} style={{ display: "inline-block" }}>
      {children}
    </div>
  );
}

/* ---------- Nav ---------- */
export function Nav() {
  return (
    <nav className="site-nav">
      <div className="wrap nav-inner">
        <TransitionLink href="/" tag="AASHRITHA.ATIMYALA" className="wordmark">
          <>
            AASHRITHA<span>.ATIMYALA</span>
          </>
        </TransitionLink>
        <ul className="nav-links">
          <li className="hide-m">
            <TransitionLink href="/" tag="WORK" anchor="work">
              Work
            </TransitionLink>
          </li>
          <li className="hide-m">
            <TransitionLink href="/" tag="ABOUT" anchor="about">
              About
            </TransitionLink>
          </li>
          <li>
            <TransitionLink href="/" tag="CONTACT" anchor="contact" className="btn-hire">
              Hire me
            </TransitionLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

/* ---------- Ledger ticker ---------- */
const TAPE = (
  <>
    TXN <b>22,000,000</b>/MO<i>·</i>DOCS <b>12,000+</b> INDEXED<i>·</i>MODELS <b>40+</b> IN PROD
    <i>·</i>HRS <b>3,200+</b> SAVED/YR<i>·</i>SERVICES <b>150+</b> DEPLOYED<i>·</i>MERCHANTS{" "}
    <b>100,000+</b> SERVED<i>·</i>
  </>
);

export function Ledger() {
  return (
    <div className="ledger" aria-label="Career metrics ticker">
      <div className="tape">
        <span>{TAPE}</span>
        <span aria-hidden="true">{TAPE}</span>
      </div>
    </div>
  );
}

/* ---------- Footer ---------- */
export function Footer({ right }: { right: string }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© 2026 AASHRITHA ATIMYALA</span>
        <span>{right}</span>
      </div>
    </footer>
  );
}
