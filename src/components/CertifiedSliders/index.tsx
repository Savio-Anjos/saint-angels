"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeftCircle, ArrowRightCircle, ExternalLink } from "react-feather";
import styles from "./styles.module.css";
import certificado from "@/../public/certificado.svg";

export function CertifiedSliders() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(2);

  const cards = Array(20).fill({
    platform: "Udemy",
    title: "Desenvolvimento Web",
    time: "114.5h",
    image: certificado,
  });

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;

      if (w < 1450) {
        setCardsPerView(1);
      } else if (w < 2300) {
        setCardsPerView(2);
      } else if (w < 2500) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }

      setCurrentIndex(0);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = cards.length - cardsPerView;

  const next = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <div className={styles.sliderContainer}>
      <button className={styles.leftBtn} onClick={prev}>
        <ArrowLeftCircle strokeWidth={0.5} />
      </button>

      <div className={styles.sliderWrapper}>
        <div
          className={styles.inner}
          style={{
            transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
          }}
        >
          {cards.map((card, index) => (
            <div className={styles.slide} key={index}>
              <section className={styles.containerCard}>
                <div className={styles.containerImage}>
                  <Image
                    src={card.image}
                    alt="Certificado"
                    fill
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
                    Ver Credencial <ExternalLink size={18} />
                  </button>
                </div>
              </section>
            </div>
          ))}
        </div>
      </div>

      <button className={styles.rightBtn} onClick={next}>
        <ArrowRightCircle strokeWidth={0.5} />
      </button>
    </div>
  );
}
