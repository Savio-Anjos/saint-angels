"use client";

import styles from "./styles.module.css";

export interface TechCardProps {
  label: string;
  background: string;
  color: string;
  borderColor: string;
}

export function TechCard({
  label,
  background,
  color,
  borderColor,
}: TechCardProps) {
  return (
    <div className={styles.containerTechnologies}>
      <p
        className={styles.coreTechnologies}
        style={{
          backgroundColor: background,
          color: color,
          border: `1px solid ${borderColor}`,
        }}
      >
        {label}
      </p>
    </div>
  );
}
