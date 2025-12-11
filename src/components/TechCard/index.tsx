"use client";

import styles from "./styles.module.css";

interface TechCardProps {
  label: string;
  bg: string;
  color: string;
  border: string;
}

export default function TechCard({ label, bg, color, border }: TechCardProps) {
  return (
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
  );
}
