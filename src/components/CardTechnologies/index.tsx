"use client";

import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { CardTechnologiesProps } from "./types";

export function CardTechnologies({
  title,
  technologies,
  themeColors,
}: CardTechnologiesProps) {
  const [showCard, setShowCard] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setShowCard(window.innerWidth >= 1400);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => {
      window.removeEventListener("resize", checkScreen);
    };
  }, []);

  if (!showCard) return null;

  return (
    <div
      className={styles.cardTechnologies}
      style={{
        border: `1px solid ${themeColors?.color4 || "#19A4B7"}`,
      }}
    >
      <div className={styles.containerTitleCard}>
        <h2
          className={styles.titleCard}
          style={{
            color: themeColors?.color8 || "#F6F6F6",
          }}
        >
          {title}
        </h2>
      </div>

      <div className={styles.containerTechnologies}>
        {technologies.map((tech) => (
          <div
            key={tech}
            className={styles.technologies}
            style={{
              background: `linear-gradient(135deg, ${
                themeColors?.color10 || "#1E546E"
              }, ${themeColors?.color15 || "#3495C4"})`,
            }}
          >
            <h3
              style={{
                color: themeColors?.color8 || "#F6F6F6",
              }}
            >
              {tech}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}
