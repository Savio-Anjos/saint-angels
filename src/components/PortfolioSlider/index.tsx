"use client";
import { useRef } from "react";
import styles from "./styles.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import Image from "next/image";

import { ChevronLeft, ChevronRight } from "react-feather";

import banercomposisound from "@/../public/banner-composisound.png";
import bannercomposisoundcompositions from "@/../public/banner-composisound-compositions.png";
import bannercomposisoundcontact from "@/../public/banner-composisound-contact.png";
import logocomposisound from "@/../public/logo-composisound.png";

const images = [
  banercomposisound,
  bannercomposisoundcompositions,
  bannercomposisoundcontact,
  logocomposisound,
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

      <section className={styles.sliderGrid}>
        <button className={styles.navButton} onClick={handlePrev}>
          <ChevronLeft size={60} color="#27e7ec" strokeWidth={1.5} />
        </button>

        <div className={styles.sliderWrapper}>
          <Swiper
            modules={[Autoplay, Navigation]}
            loop={true}
            slidesPerView={1}
            navigation={false}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            className={styles.fullSwiper}
          >
            {images.map((img, i) => (
              <SwiperSlide key={i}>
                <div className={styles.card}>
                  <Image
                    src={img}
                    alt={`Banner ${i + 1}`}
                    className={styles.imageInside}
                    priority={i === 0}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <button className={styles.navButton} onClick={handleNext}>
          <ChevronRight size={60} color="#27e7ec" strokeWidth={1.5} />
        </button>
      </section>
    </main>
  );
}
