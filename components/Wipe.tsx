"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type WipeContextType = {
  navigate: (href: string, tag: string, anchor?: string) => void;
};

const WipeContext = createContext<WipeContextType>({ navigate: () => {} });

export function useWipe() {
  return useContext(WipeContext);
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function WipeProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const [covering, setCovering] = useState(false);
  const [tag, setTag] = useState("");
  const pendingAnchor = useRef<string | undefined>(undefined);
  const awaitingPath = useRef<string | null>(null);

  const scrollToAnchor = useCallback((anchor?: string) => {
    if (anchor) {
      const el = document.getElementById(anchor);
      if (el) {
        el.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, []);

  const navigate = useCallback(
    (href: string, newTag: string, anchor?: string) => {
      // Same page: just scroll.
      if (href === pathname) {
        if (anchor) {
          const el = document.getElementById(anchor);
          el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        }
        return;
      }
      if (reduce) {
        pendingAnchor.current = anchor;
        awaitingPath.current = href;
        router.push(href);
        return;
      }
      setTag(newTag);
      setCovering(true);
      pendingAnchor.current = anchor;
      awaitingPath.current = href;
      // Push after the cover animation has hidden the page.
      window.setTimeout(() => router.push(href), 480);
    },
    [pathname, reduce, router]
  );

  // When the new route has rendered underneath the cover, reveal it.
  useEffect(() => {
    if (awaitingPath.current && pathname === awaitingPath.current) {
      awaitingPath.current = null;
      scrollToAnchor(pendingAnchor.current);
      pendingAnchor.current = undefined;
      // Small beat so the new page paints before the wipe lifts.
      const t = window.setTimeout(() => setCovering(false), 120);
      return () => window.clearTimeout(t);
    }
  }, [pathname, scrollToAnchor]);

  return (
    <WipeContext.Provider value={{ navigate }}>
      {children}
      <AnimatePresence>
        {covering && (
          <motion.div
            className="wipe"
            initial={{ scaleY: 0, transformOrigin: "bottom" }}
            animate={{ scaleY: 1, transformOrigin: "bottom" }}
            exit={{ scaleY: 0, transformOrigin: "top" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <motion.span
              className="tag"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.18, duration: 0.2 }}
            >
              {tag}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </WipeContext.Provider>
  );
}

export function TransitionLink({
  href,
  tag,
  anchor,
  className,
  children,
}: {
  href: string;
  tag: string;
  anchor?: string;
  className?: string;
  children: ReactNode;
}) {
  const { navigate } = useWipe();
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // allow new-tab behavior
    e.preventDefault();
    navigate(href, tag, anchor);
  };
  return (
    <a href={anchor ? `${href}#${anchor}` : href} className={className} onClick={onClick}>
      {children}
    </a>
  );
}
