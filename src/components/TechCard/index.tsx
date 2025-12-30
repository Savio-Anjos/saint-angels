"use client";

import { div } from "three/tsl";
import styles from "./styles.module.css";

export interface TechCardProps {
  label: string;
  bg?: string;
  color?: string;
  border?: string;
}

export function TechCard({
  label,
  bg = "var(--color-blue-650)",
  color = "var(--color-blue-600)",
  border = "var(--color-blue-500)",
}: TechCardProps) {
  return (
    <div className={styles.containerTechnologies}>
      <p
        className={styles.coreTechnologies}
        style={{
          backgroundColor: bg,
          color: color,
          border: `1px solid ${border}`,
        }}
      >
        {label}
      </p>
    </div>
  );
}
