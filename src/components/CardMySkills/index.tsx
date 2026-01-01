"use client";

import Image from "next/image";
import styles from "./styles.module.css";
import { ThemeColors } from "@/data/portfolios/types";
import { useState } from "react";

type CardMySkillsProps = {
  image: string;
  alt: string;
  themeColors?: ThemeColors;
};

export default function CardMySkills({
  image,
  alt,
  themeColors,
}: CardMySkillsProps) {
  const [imageHover, setImageHover] = useState(false);

  return (
    <div className={styles.skill}>
      <div
        className={styles.bar}
        style={{
          backgroundColor: themeColors?.color5 || "#168386",
        }}
      />
      <div
        className={styles.containerImage}
        style={{
          backgroundColor: themeColors?.color3 || "#0F1A27",
          boxShadow: `6px 6px 12px 0px ${themeColors?.color13 || "#1B334D"}`,
        }}
      >
        <Image
          src={image}
          alt={alt}
          className={styles.image}
          width={64}
          height={64}
          priority
          onMouseEnter={() => setImageHover(true)}
          onMouseLeave={() => setImageHover(false)}
          style={{
            transform: imageHover ? "scale(1.1)" : "scale(1)",
            transition: "transform 0.25s ease",
          }}
        />
      </div>
    </div>
  );
}
