"use client";

import { useEffect, useState } from "react";

export function useScreenWidth(minWidth: number) {
  const [isMatch, setIsMatch] = useState(false);

  useEffect(() => {
    const checkWidth = () => {
      setIsMatch(window.innerWidth >= minWidth);
    };

    checkWidth();
    window.addEventListener("resize", checkWidth);

    return () => window.removeEventListener("resize", checkWidth);
  }, [minWidth]);

  return isMatch;
}
