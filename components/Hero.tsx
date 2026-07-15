"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Magnetic } from "./ui";
import { TransitionLink, useWipe } from "./Wipe";

const HeroField = dynamic(() => import("./HeroField"), { ssr: false });

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const { navigate } = useWipe();
  const [show3d, setShow3d] = useState(false);

  useEffect(() => {
    // 3D field only on capable, motion-friendly, larger screens.
    const fine = window.matchMedia("(pointer:fine)").matches;
    const wide = window.innerWidth > 860;
    if (fine && wide && !reduce) setShow3d(true);
  }, [reduce]);

  const line = (i: number) => ({
    initial: reduce ? {} : { y: "110%" },
    animate: { y: "0%" },
    transition: { duration: 0.9, ease: EASE, delay: 0.05 + i * 0.1 },
  });
  const fade = (d: number) => ({
    initial: reduce ? {} : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: d },
  });

  return (
    <header className="hero" id="top">
      {show3d && <HeroField />}
      <div className="wrap hero-inner">
        <motion.p className="eyebrow" {...fade(0)}>
          Software engineer · GenAI &amp; distributed systems
        </motion.p>
        <h1 className="display">
          <span className="line">
            <motion.span style={{ display: "inline-block" }} {...line(0)}>
              I build AI systems
            </motion.span>
          </span>
          <span className="line">
            <motion.span style={{ display: "inline-block" }} {...line(1)}>
              <em>banks trust.</em>
            </motion.span>
          </span>
        </h1>
        <motion.p className="hero-sub" {...fade(0.25)}>
          4+ years shipping production GenAI, payments platforms, and cloud infrastructure in
          regulated fintech — <strong>22M transactions a month</strong> at PNC,{" "}
          <strong>4M payment requests a day</strong> at Paytm.
        </motion.p>
        <motion.div className="hero-ctas" {...fade(0.4)}>
          <Magnetic>
            <a
              className="btn-primary"
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                navigate("/", "WORK", "work");
              }}
            >
              View my work
            </a>
          </Magnetic>
          <Magnetic>
            <TransitionLink href="/" tag="CONTACT" anchor="contact" className="btn-ghost">
              Hire me
            </TransitionLink>
          </Magnetic>
        </motion.div>
      </div>
    </header>
  );
}
