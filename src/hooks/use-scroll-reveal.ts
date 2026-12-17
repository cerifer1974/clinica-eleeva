"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

interface UseScrollRevealOptions {
  /** Root margin for IntersectionObserver (e.g., "-100px" to trigger earlier) */
  rootMargin?: string;
  /** Threshold(s) for intersection */
  threshold?: number | number[];
  /** Only trigger once */
  once?: boolean;
  /** Delay before starting animation (ms) */
  delay?: number;
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollRevealOptions = {}
): [RefObject<T>, boolean] {
  const {
    rootMargin = "-50px",
    threshold = 0.1,
    once = true,
    delay = 0,
  } = options;

  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          if (delay > 0) {
            setTimeout(() => setIsVisible(true), delay);
          } else {
            setIsVisible(true);
          }
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin, threshold, once, delay]);

  return [ref, isVisible];
}

/** Hook for staggering multiple elements */
export function useStaggeredReveal<T extends HTMLElement = HTMLDivElement>(
  count: number,
  options: UseScrollRevealOptions & { baseDelay?: number; stepDelay?: number } = {}
): [RefObject<T>, boolean[]] {
  const {
    rootMargin = "-50px",
    threshold = 0.1,
    once = true,
    baseDelay = 0,
    stepDelay = 50,
  } = options;

  const ref = useRef<T>(null);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(
    Array(count).fill(false)
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          // Stagger the visibility
          for (let i = 0; i < count; i++) {
            const itemDelay = baseDelay + i * stepDelay;
            setTimeout(() => {
              setVisibleItems((prev) => {
                const next = [...prev];
                next[i] = true;
                return next;
              });
            }, itemDelay);
          }
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setVisibleItems(Array(count).fill(false));
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin, threshold, once, count, baseDelay, stepDelay]);

  return [ref, visibleItems];
}