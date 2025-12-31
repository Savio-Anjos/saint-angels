"use client";

import styles from "./styles.module.css";
import { Experience } from "@/data/portfolios/types";
import { Experience as ExperienceItem } from "../Experience";
import { CardTechnologies } from "../CardTechnologies";

interface Props {
  experience: Experience;
  isLast?: boolean;
}

export function ExperienceContainer({ experience, isLast }: Props) {
  return (
    <main className={styles.container}>
      <div className={styles.item}>
        <ExperienceItem
          title={experience.role}
          company={experience.company}
          date={experience.period}
          description={experience.description}
          isLast={isLast}
        />

        <div className={styles.techCard}>
          <CardTechnologies
            title={experience.stackType}
            technologies={experience.technologies}
          />
        </div>
      </div>
    </main>
  );
}
