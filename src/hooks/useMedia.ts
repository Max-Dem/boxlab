"use client";

import { useEffect, useState, type RefObject } from "react";

export function useIsMobile(breakpoint = 1024): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    setIsMobile(query.matches);
    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [breakpoint]);

  return isMobile;
}

export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  options: IntersectionObserverInit = { rootMargin: "200px 0px", threshold: 0.01 },
): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      options,
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, options.rootMargin, options.threshold]);

  return inView;
}
