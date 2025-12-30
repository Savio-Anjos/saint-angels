"use client";

import styles from "./styles.module.css";
import { Experience } from "../Experience";
import { CardTechnologies } from "../CardTechnologies";

interface Props {
  list: {
    title: string;
    company: string;
    date: string;
    description: string;
  };
  card: {
    title: string;
    technologies: string[];
  };
  isLast?: boolean;
}

export function ExperienceContainer({ list, card, isLast }: Props) {
  return (
    <main className={styles.container}>
      <div className={styles.item}>
        <Experience {...list} isLast={isLast} />
        <div className={styles.techCard}>
          <CardTechnologies {...card} />
        </div>
      </div>
    </main>
  );
}
