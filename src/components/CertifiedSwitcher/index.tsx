"use client";

import { useState, useEffect } from "react";
import { Shuffle } from "react-feather";
import styles from "./styles.module.css";
import { CertifiedSliders } from "../CertifiedSliders";
import { CertifiedList } from "../CertifiedList";
import { CertifiedSwitcherProps } from "./types";

export function CertifiedSwitcher({ certificates }: CertifiedSwitcherProps) {
  const [viewMode, setViewMode] = useState<"cards" | "list">("cards");
  const [showAll, setShowAll] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(false);
    const t = setTimeout(() => setAnimate(true), 50);
    return () => clearTimeout(t);
  }, [viewMode]);

  return (
    <>
      <div className={styles.containerToggleButton}>
        <button
          className={styles.toggleButton}
          onClick={() => {
            setViewMode(viewMode === "cards" ? "list" : "cards");
            setShowAll(false);
          }}
        >
          <Shuffle className={styles.shuffle} />
          {viewMode === "cards" ? "Lista" : "Cards"}
        </button>
      </div>

      <section className={styles.content}>
        {viewMode === "cards" && (
          <div
            style={{
              opacity: animate ? 1 : 0,
              transform: animate ? "translateX(0)" : "translateX(-120px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            <CertifiedSliders certificates={certificates} />
          </div>
        )}

        {viewMode === "list" && (
          <div
            style={{
              opacity: animate ? 1 : 0,
              transform: animate ? "translateX(0)" : "translateX(120px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            <CertifiedList certificates={certificates} showAll={showAll} />
          </div>
        )}
      </section>

      {viewMode === "list" && (
        <div className={styles.containerAdd}>
          <button className={styles.add} onClick={() => setShowAll(!showAll)}>
            {showAll ? "Ver menos" : "Ver mais"}
          </button>
        </div>
      )}
    </>
  );
}
