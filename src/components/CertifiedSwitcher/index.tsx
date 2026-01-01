"use client";

import { useState, useEffect } from "react";
import { Shuffle } from "react-feather";
import styles from "./styles.module.css";
import { CertifiedSliders } from "../CertifiedSliders";
import { CertifiedList } from "../CertifiedList";
import { CertifiedSwitcherProps } from "./types";

export function CertifiedSwitcher({
  certificates,
  themeColors,
}: CertifiedSwitcherProps) {
  const [viewMode, setViewMode] = useState<"cards" | "list">("cards");
  const [showAll, setShowAll] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [toggleHover, setToggleHover] = useState(false);
  const [addHover, setAddHover] = useState(false);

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
          onMouseEnter={() => setToggleHover(true)}
          onMouseLeave={() => setToggleHover(false)}
          style={{
            border: `1px solid ${themeColors?.color2 || "#7072A2"}`,
            color: themeColors?.color8 || "#F6F6F6",
            transform: toggleHover ? "scale(1.1)" : "scale(1)",
            transition: "transform 0.3s ease",
          }}
        >
          <Shuffle
            className={styles.shuffle}
            style={{
              color: themeColors?.color1 || "#27E7EC",
            }}
          />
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
            <CertifiedSliders
              certificates={certificates}
              themeColors={themeColors}
            />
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
            <CertifiedList
              certificates={certificates}
              showAll={showAll}
              themeColors={themeColors}
            />
          </div>
        )}
      </section>

      {viewMode === "list" && (
        <div className={styles.containerAdd}>
          <button
            className={styles.add}
            onClick={() => setShowAll(!showAll)}
            onMouseEnter={() => setAddHover(true)}
            onMouseLeave={() => setAddHover(false)}
            style={{
              color: themeColors?.color2 || "#7072A2",
              transform: addHover ? "scale(1.3)" : "scale(1)",
              transition: "transform 0.3s ease",
            }}
          >
            {showAll ? "Ver menos" : "Ver mais"}
          </button>
        </div>
      )}
    </>
  );
}
