"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeftCircle, ArrowRightCircle, ExternalLink } from "react-feather";

import certificado from "@/../public/certificado.svg";
import styles from "./styles.module.css";

export function CertifiedCards() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const cards = Array(20).fill({
    platform: "Udemy",
    title: "Desenvolvimento Web",
    time: "114.5h",
    image: certificado,
  });

  const next = () =>
    setCurrentIndex((prev) => (prev + 2 >= cards.length ? 0 : prev + 2));

  const prev = () =>
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(cards.length - 2, 0) : prev - 2
    );

  return (
    <div className={styles.sliderWrapper}>
      <button className={styles.leftBtn} onClick={prev}>
        <ArrowLeftCircle size={80} strokeWidth={0.5} />
      </button>

      <div className={styles.slider}>
        <div
          className={styles.inner}
          style={{ transform: `translateX(-${currentIndex * 50}%)` }}
        >
          {cards.map((card, index) => (
            <div className={styles.slide} key={index}>
              <section className={styles.containerCard}>
                <div className={styles.containerImage}>
                  <Image
                    src={card.image}
                    alt="Certificado"
                    className={styles.image}
                  />
                </div>

                <div className={styles.containerPlatformName}>
                  {card.platform}
                </div>

                <div className={styles.containerSubTitle}>
                  <h1 className={styles.subTitle}>{card.title}</h1>
                </div>

                <div className={styles.containerTimer}>
                  <p className={styles.timer}>{card.time}</p>
                </div>

                <div className={styles.containerButton}>
                  <button className={styles.button}>
                    Ver Credencial <ExternalLink />
                  </button>
                </div>
              </section>
            </div>
          ))}
        </div>
      </div>

      <button className={styles.rightBtn} onClick={next}>
        <ArrowRightCircle size={80} strokeWidth={0.5} />
      </button>
    </div>
  );
}
