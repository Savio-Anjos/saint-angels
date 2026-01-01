"use client";

import styles from "./styles.module.css";
import { Experience } from "@/data/portfolios/types";
import { Experience as ExperienceItem } from "../Experience";
import { CardTechnologies } from "../CardTechnologies";
import { ExperienceContainerProps } from "./types";

export function ExperienceContainer({
  experience,
  isLast,
  themeColors,
}: ExperienceContainerProps) {
  return (
    <main className={styles.container}>
      <div className={styles.item}>
        <ExperienceItem
          title={experience.role}
          company={experience.company}
          date={experience.period}
          description={experience.description}
          isLast={isLast}
          themeColors={themeColors}
        />

        <div className={styles.techCard}>
          <CardTechnologies
            title={experience.stackType}
            technologies={experience.technologies}
            themeColors={themeColors}
          />
        </div>
      </div>
    </main>
  );
}
