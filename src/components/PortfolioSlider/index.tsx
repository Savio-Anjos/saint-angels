"use client";

import { useRef } from "react";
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
  "O ComposiSound é um projeto criado para apresentar o universo musical do compositor Eliel Anjos.\n\nAqui você encontra suas obras, influências, história criativa e a forma única com que ele transforma emoções em música. O site reúne composições, conceitos e experimentações sonoras, permitindo que o público conheça mais profundamente a identidade artística do compositor.\n\nCada página foi desenvolvida para transmitir a essência musical e visual que representa o estilo de Eliel, resultando em uma experiência completa para quem deseja explorar sua arte.",

  "A missão do ComposiSound é levar a música de Eliel Anjos ao mundo.\n\nO projeto nasceu da necessidade de criar um espaço que valorizasse suas composições, conectando pessoas à sua voz artística e à beleza das melodias que ele cria. Aqui, cada obra é apresentada com cuidado, mostrando não apenas o resultado final, mas também inspirações, sentimentos e histórias por trás das músicas.\n\nO ComposiSound funciona como uma vitrine digital, levando suas criações a novos públicos, ampliando seu alcance e fortalecendo a presença da música autoral na internet.",

  "No ComposiSound você pode explorar composições, projetos, colaborações e conteúdos exclusivos criados por Eliel Anjos.\n\nO site reúne desde trilhas, arranjos e produções completas até pequenos experimentos musicais que revelam seu processo criativo.\n\nCada detalhe foi pensado para aproximar você do compositor, oferecendo uma experiência imersiva que combina som, imagem e narrativa. Seja para descobrir novos trabalhos, acompanhar projetos futuros ou simplesmente apreciar boa música, o ComposiSound é o lugar ideal para conhecer profundamente a arte de Eliel Anjos.",
];

export function PortfolioSlider() {
  const swiperRef = useRef<any>(null);

  const handleNext = () => {
    swiperRef.current?.slideNext();
    swiperRef.current?.autoplay.start();
  };

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
    swiperRef.current?.autoplay.start();
  };

  return (
    <main className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>Projetos realizados</h1>
      </div>

      <div className={styles.sliderContainer}>
        <button className={styles.arrowBtn} onClick={handlePrev}>
          <ChevronLeft size={48} color="#27e7ec" strokeWidth={1.5} />
        </button>

        <Swiper
          modules={[Autoplay]}
          loop={true}
          slidesPerView={1}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          className={styles.swiperWrapper}
        >
          {images.map((img, i) => (
            <SwiperSlide key={i}>
              <div className={styles.card}>
                <div className={styles.mainImage}>
                  <Image
                    src={img}
                    alt={`Banner ${i + 1}`}
                    className={styles.imageInside}
                    priority={i === 0}
                    fill
                  />
                </div>

                {/* --- FOOTER DENTRO DO CARD --- */}
                <footer className={styles.cardFooter}>
                  <div className={styles.cardFooterText}>
                    <span>TypeScript</span>
                    <span className={styles.cardFooterDot}></span>
                    <span>JavaScript</span>
                    <span className={styles.cardFooterDot}></span>
                    <span>NodeJS</span>
                    <span className={styles.cardFooterDot}></span>
                    <span>React</span>
                  </div>
                </footer>

                <div className={styles.sideBanner}>
                  <h2 className={styles.dynamicTitle}>{titles[i]}</h2>

                  <p>{texts[i]}</p>

                  <div className={styles.containerButton}>
                    <button className={styles.button}>
                      Ver mais do projeto
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button className={styles.arrowBtn} onClick={handleNext}>
          <ChevronRight size={48} color="#27e7ec" strokeWidth={1.5} />
        </button>
      </div>
    </main>
  );
}
