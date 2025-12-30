"use client";

import { useEffect, useRef, useState } from "react";

export function useScreenWidth(minWidth: number) {
  const [isMatch, setIsMatch] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const ref = useRef<HTMLDivElement | null>(null);

  /* ================= WIDTH ================= */
  useEffect(() => {
    const checkWidth = () => {
      setIsMatch(window.innerWidth >= minWidth);
    };

    checkWidth();
    window.addEventListener("resize", checkWidth);

    return () => window.removeEventListener("resize", checkWidth);
  }, [minWidth]);

  /* ================= REVEAL ================= */
  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // anima só uma vez
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return {
    isMatch,
    isVisible,
    ref,
  };
}
