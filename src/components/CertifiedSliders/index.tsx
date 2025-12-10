"use client";
import { useState } from "react";
import Image from "next/image";
import certificado from "@/../public/certificado.svg";
import arrowtop from "@/../public/arrow-top.svg";
import arrowbottom from "@/../public/arrow-bottom.svg";
import {
  ArrowRightCircle,
  ArrowLeftCircle,
  ExternalLink,
  Shuffle,
} from "react-feather";
import styles from "./styles.module.css";

export function CertifiedSliders() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"cards" | "list">("cards");

  const cards = [
    {
      platform: "Udemy",
      title: "Desenvolvimento",
      time: "114.5h",
      image: certificado,
    },
    {
      platform: "Udemy",
      title: "Desenvolvimento",
      time: "114.5h",
      image: certificado,
    },
    {
      platform: "Udemy",
      title: "Desenvolvimento",
      time: "114.5h",
      image: certificado,
    },
    {
      platform: "Udemy",
      title: "Desenvolvimento",
      time: "114.5h",
      image: certificado,
    },
    {
      platform: "Udemy",
      title: "Desenvolvimento",
      time: "114.5h",
      image: certificado,
    },
    {
      platform: "Udemy",
      title: "Desenvolvimento",
      time: "114.5h",
      image: certificado,
    },
    {
      platform: "Udemy",
      title: "Desenvolvimento",
      time: "114.5h",
      image: certificado,
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 2 >= cards.length ? 0 : prev + 2));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(cards.length - 2, 0) : prev - 2
    );
  };

  return (
    <main className={styles.container}>
      <div className={styles.containerToggleButton}>
        <button
          className={styles.toggleButton}
          onClick={() => setViewMode(viewMode === "cards" ? "list" : "cards")}
        >
          <Shuffle className={styles.shuffle} />
          {viewMode === "cards" ? "lista" : "Cards"}
        </button>
      </div>

      <section className={styles.content}>
        {viewMode === "cards" && (
          <div className={styles.sliderWrapper}>
            <button className={styles.leftBtn} onClick={prevSlide}>
              <ArrowLeftCircle size={80} strokeWidth={1} />
            </button>

            <div className={styles.slider}>
              <div
                className={styles.inner}
                style={{
                  transform: `translateX(-${currentIndex * 50}%)`,
                }}
              >
                {cards.map((card, index) => (
                  <div className={styles.slide} key={index}>
                    <section className={styles.containerCard}>
                      <div className={styles.containerImage}>
                        <Image
                          src={card.image}
                          alt="Certificado"
                          className={styles.image}
                          priority
                        />
                      </div>
                      <div>
                        <div className={styles.containerPlatformName}>
                          <p className={styles.platformName}>{card.platform}</p>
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
                      </div>
                    </section>
                  </div>
                ))}
              </div>
            </div>

            <button className={styles.rightBtn} onClick={nextSlide}>
              <ArrowRightCircle size={80} strokeWidth={1} />
            </button>
          </div>
        )}

        {viewMode === "list" && (
          <section className={styles.containerList}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div className={styles.list} key={i}>
                <div className={styles.containerPlatformList}>
                  <p className={styles.platformNameList}>Udemy</p>
                </div>
                <div className={styles.containerDescription}>
                  <p className={styles.description}>
                    Desenvolvimento web completo - 2022 + 20 projetos
                  </p>
                </div>

                <div className={styles.containerImageIcon}>
                  <Image
                    src={i === 1 ? arrowtop : arrowbottom}
                    alt="Icone de seta"
                    className={styles.imageIcon}
                    priority
                  />
                  <div className={styles.containerTimerList}>
                    <p className={styles.timerList}>114.5h</p>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}
      </section>
    </main>
  );
}
