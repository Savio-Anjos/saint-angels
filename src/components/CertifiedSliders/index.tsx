"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeftCircle, ArrowRightCircle, ExternalLink } from "react-feather";
import styles from "./styles.module.css";
import { CertifiedSlidersProps } from "./types";

export function CertifiedSliders({ certificates }: CertifiedSlidersProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(2);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setCardsPerView(w < 1450 ? 1 : w < 2500 ? 2 : 3);
      setCurrentIndex(0);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = certificates.length - cardsPerView;

  const next = () => setCurrentIndex((p) => (p >= maxIndex ? 0 : p + 1));
  const prev = () => setCurrentIndex((p) => (p <= 0 ? maxIndex : p - 1));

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
          {certificates.map((cert) => (
            <div className={styles.slide} key={cert.id}>
              <section className={styles.containerCard}>
                <div className={styles.containerImage}>
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className={styles.image}
                  />
                </div>

                <div className={styles.containerPlatformName}>
                  {cert.platform}
                </div>

                <h1 className={styles.subTitle}>{cert.title}</h1>

                <p className={styles.timer}>{cert.workload}</p>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.button}
                  >
                    Ver Credencial <ExternalLink size={18} />
                  </a>
                )}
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
