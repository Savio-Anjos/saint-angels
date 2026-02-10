"use client";

import React from "react";
import Image from "next/image";
import styles from "./styles.module.css";
import bar from "@/../public/bar.svg";
import { useScreenWidth } from "@/Hook/hook";

interface ServiceCardProps {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  items: string[];
  direction: "left" | "right";
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  items,
  direction,
}: ServiceCardProps) {
  const { ref, isVisible } = useScreenWidth(0);

  return (
    <div
      ref={ref}
      className={`
        ${styles.card}
        reveal
        ${direction === "left" ? "from-left" : "from-right"}
        ${isVisible ? "show" : ""}
      `}
    >
      <div className={styles.containerBar}>
        <Image src={bar} alt="bar" className={styles.bar} priority />
      </div>

      <div className={styles.containerIcon}>
        <Icon className={styles.icon} />
      </div>

      <div className={styles.subTitle}>
        <h2>{title}</h2>
      </div>

      <div className={styles.textContainer}>
        <p className={`${styles.text} ${styles.emphasis}`}>{description}</p>
      </div>

      <div className={styles.ability}>
        {items.map((item) => (
          <div key={item} className={styles.itens}>
            <div className={styles.point}></div>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
