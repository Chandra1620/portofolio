import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Adds `reveal-in` to every `.reveal` element as it scrolls into view.
 * Combines IntersectionObserver, lightweight RAF scroll fallback, and MutationObserver
 * so below-the-fold sections and dynamically filtered items appear smoothly without ever getting stuck hidden.
 */
export function useReveal() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const revealAll = () => {
      document.querySelectorAll<HTMLElement>(".reveal:not(.reveal-in)").forEach((el) => {
        el.classList.add("reveal-in");
      });
    };

    if (
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      revealAll();
      return;
    }

    const revealVisibleNow = () => {
      const thresholdY = window.innerHeight * 0.95;
      document.querySelectorAll<HTMLElement>(".reveal:not(.reveal-in)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= thresholdY) {
          el.classList.add("reveal-in");
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.95) {
            entry.target.classList.add("reveal-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
    );

    const observePending = () => {
      const thresholdY = window.innerHeight * 0.95;
      document.querySelectorAll<HTMLElement>(".reveal:not(.reveal-in)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= thresholdY) {
          el.classList.add("reveal-in");
        } else {
          io.observe(el);
        }
      });
    };

    observePending();

    let rafPending = false;
    const handleScroll = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        revealVisibleNow();
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const root = document.getElementById("main-content") ?? document.body;
    const mo = new MutationObserver(() => {
      observePending();
    });
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);
}
