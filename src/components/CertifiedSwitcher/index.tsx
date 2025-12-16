"use client";

import { useState } from "react";
import { Shuffle } from "react-feather";
import styles from "./styles.module.css";
import { CertifiedCards } from "../CertifiedCards";
import { CertifiedList } from "../CertifiedList";

export function CertifiedSwitcher() {
  const [viewMode, setViewMode] = useState<"cards" | "list">("cards");
  const [showAll, setShowAll] = useState(false);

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
        <div
          className={`${styles.fadeWrapper} ${
            viewMode === "cards" ? "" : styles.hidden
          }`}
        >
          {viewMode === "cards" && <CertifiedCards />}
        </div>

        <div
          className={`${styles.fadeWrapper} ${
            viewMode === "list" ? "" : styles.hidden
          }`}
        >
          {viewMode === "list" && <CertifiedList showAll={showAll} />}
        </div>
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
