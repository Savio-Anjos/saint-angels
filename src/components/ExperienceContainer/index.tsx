"use client";

import styles from "./styles.module.css";
import { Experience as ExperienceType } from "@/data/portfolios/types";
import { Experience } from "../Experience";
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
        <Experience
          title={experience.role}
          company={experience.company}
          startDate={experience.startDate}
          endDate={experience.endDate}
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
