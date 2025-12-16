"use client";

import { useEffect, useState } from "react";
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
  const [showCard, setShowCard] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setShowCard(window.innerWidth >= 1670);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => {
      window.removeEventListener("resize", checkScreen);
    };
  }, []);

  return (
    <div className={styles.item}>
      <Experience {...list} isLast={isLast} />
      {showCard && <CardTechnologies {...card} />}
    </div>
  );
}
