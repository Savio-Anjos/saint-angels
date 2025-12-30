"use client";

import { useRef, useState, useEffect } from "react";
import styles from "./styles.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "react-feather";

import banercomposisound from "@/../public/banner-composisound.png";
import bannercomposisoundcompositions from "@/../public/banner-composisound-compositions.png";
import bannercomposisoundcontact from "@/../public/banner-composisound-contact.png";

const images = [
  banercomposisound,
  bannercomposisoundcompositions,
  bannercomposisoundcontact,
];

const titles = ["ComposiSound", "MusicAI", "SoundShare"];

const texts = [
  "Site oficial que apresenta o universo musical do compositor Eliel Anjos. Reúne suas principais obras, influências, processo criativo e experimentações sonoras em uma experiência visual imersiva, moderna e totalmente responsiva.",
  "Plataforma de inteligência artificial para composição musical. Gera trilhas sonoras originais em segundos com base em estilo, emoção e duração desejada. Ideal para vídeos, jogos e produções audiovisuais.",
  "Rede colaborativa para músicos, produtores e compositores. Permite compartilhar projetos em andamento, trocar feedback em tempo real, colaborar remotamente e descobrir novos talentos ao redor do mundo.",
];

export function PortfolioSlider() {
  const swiperRef = useRef<any>(null);
  const [textIndex, setTextIndex] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleNext = () => {
    swiperRef.current?.slideNext();
    setTextIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
    setTextIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <main className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>Projetos realizados</h1>
      </div>

      <div
        className={styles.componente}
        style={{
          opacity: animate ? 1 : 0,
          transform: animate ? "translateX(0)" : "translateX(120px)",
          transition: "opacity 1s ease, transform 1s ease",
        }}
      >
        <div className={styles.content}>
          <div className={styles.sliderContainer}>
            <button className={styles.arrowBtn} onClick={handlePrev}>
              <ChevronLeft
                size={48}
                color="#27e7ec"
                strokeWidth={1.5}
                className={styles.left}
              />
            </button>

            <div className={styles.cardWrapper}>
              <Swiper
                modules={[Autoplay]}
                loop
                slidesPerView={1}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                speed={400}
                onSwiper={(s) => (swiperRef.current = s)}
                className={styles.swiper}
              >
                {images.map((img, i) => (
                  <SwiperSlide key={i}>
                    <div className={styles.imageContainer}>
                      <Image
                        src={img}
                        alt={titles[i]}
                        fill
                        className={styles.image}
                        priority={i === 0}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className={styles.overlay}>
                <div className={styles.sideBanner}>
                  <h2 className={styles.dynamicTitle}>{titles[textIndex]}</h2>

                  <div className={styles.containerBannerText}>
                    <p className={styles.bannerText}>{texts[textIndex]}</p>
                  </div>

                  <div className={styles.buttonContainer}>
                    <button className={styles.button}>
                      Ver mais do projeto
                    </button>
                  </div>
                </div>

                <footer className={styles.cardFooter}>
                  <div className={styles.cardFooterText}>
                    <span>TypeScript</span>
                    <span className={styles.cardFooterDot} />
                    <span>JavaScript</span>
                    <span className={styles.cardFooterDot} />
                    <span>NodeJS</span>
                    <span className={styles.cardFooterDot} />
                    <span>React</span>
                  </div>
                </footer>
              </div>
            </div>
            <button
              className={`${styles.arrowBtn} ${styles.arrowBtnRight}`}
              onClick={handleNext}
            >
              <ChevronRight
                size={48}
                color="#27e7ec"
                strokeWidth={1.5}
                className={styles.arrowBtnRight}
              />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
