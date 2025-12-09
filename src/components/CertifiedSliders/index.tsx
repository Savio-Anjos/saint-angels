"use client";

import { useState } from "react";

import certificado from "@/../public/certificado.svg";

import Image from "next/image";

import { ArrowRightCircle, ArrowLeftCircle, ExternalLink } from "react-feather";

import styles from "./styles.module.css";

export function CertifiedSliders() {
  const items = [
    <div key="1">
      <h1>oi</h1>
    </div>,
    <div key="2">
      <h1>olá</h1>
    </div>,
    <div key="3">
      <h1>arivedhesti</h1>
    </div>,
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  return (
    <main className={styles.container}>
      <div className={styles.sliderWrapper}>
        <button className={styles.leftBtn} onClick={prevSlide}>
          <ArrowLeftCircle size={40} />
        </button>

        <div className={styles.slider}>
          <div
            className={styles.inner}
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {items.map((item, index) => (
              <div className={styles.slide} key={index}>
                {item}
              </div>
            ))}
          </div>
        </div>

        <button className={styles.rightBtn} onClick={nextSlide}>
          <ArrowRightCircle size={40} />
        </button>
      </div>

      <section className={styles.containerCard}>
        <div className={styles.containerImage}>
          <Image
            src={certificado}
            alt="Certificado"
            className={styles.image}
            priority
          />
        </div>

        <div>
          <div className={styles.containerPlatformName}>
            <p className={styles.platformName}>Udemi</p>
          </div>

          <div className={styles.containerSubTitle}>
            <h1 className={styles.subTitle}>Desenvolvimento web</h1>
          </div>

          <div className={styles.containerTimer}>
            <p className={styles.timer}></p>
          </div>

          <div className={styles.containerButton}>
            <button className={styles.button}>
              Ver Credencial <ExternalLink />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
