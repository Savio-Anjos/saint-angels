"use client";

import { useEffect, useState } from "react";
import styles from "./styles.module.css";

interface Props {
  title: string;
  technologies: string[];
}

export function CardTechnologies({ title, technologies }: Props) {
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
    <div className={styles.cardTechnologies}>
      <div className={styles.containerTitleCard}>
        <h2 className={styles.titleCard}>{title}</h2>
      </div>

      <div className={styles.containerTechnologies}>
        {technologies.map((tech) => (
          <div key={tech} className={styles.technologies}>
            <h3>{tech}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
