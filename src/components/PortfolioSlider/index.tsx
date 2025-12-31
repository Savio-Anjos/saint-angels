"use client";

import { useRef, useState, useEffect } from "react";
import styles from "./styles.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "react-feather";

import { PortfolioSliderProps } from "./types";

export function PortfolioSlider({ projects }: PortfolioSliderProps) {
  const swiperRef = useRef<any>(null);
  const [textIndex, setTextIndex] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(t);
  }, []);

  if (!projects.length) return null;

  const handleNext = () => {
    swiperRef.current?.slideNext();
    setTextIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
    setTextIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const activeProject = projects[textIndex];

  return (
    <main id="projects" className={styles.container}>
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
              <ChevronLeft size={48} strokeWidth={1.5} />
            </button>

            <div className={styles.cardWrapper}>
              <Swiper
                modules={[Autoplay]}
                loop
                slidesPerView={1}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                speed={400}
                onSwiper={(s) => (swiperRef.current = s)}
                onSlideChange={(s) =>
                  setTextIndex(s.realIndex % projects.length)
                }
                className={styles.swiper}
              >
                {projects.map((project, i) => (
                  <SwiperSlide key={project.id}>
                    <div className={styles.imageContainer}>
                      <Image
                        src={project.banner}
                        alt={project.title}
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
                  <h2 className={styles.dynamicTitle}>{activeProject.title}</h2>

                  <div className={styles.containerBannerText}>
                    <p className={styles.bannerText}>
                      {activeProject.description}
                    </p>
                  </div>

                  {activeProject.link && (
                    <div className={styles.buttonContainer}>
                      <a
                        href={activeProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.button}
                      >
                        Ver mais do projeto
                      </a>
                    </div>
                  )}
                </div>

                <footer className={styles.cardFooter}>
                  <div className={styles.cardFooterText}>
                    {activeProject.technologies.map((tech, index) => (
                      <div key={tech} className={styles.techItem}>
                        <span className={styles.circle} />
                        <span className={styles.techText}>{tech}</span>

                        {index < activeProject.technologies.length - 1 && (
                          <span className={styles.cardFooterDot} />
                        )}
                      </div>
                    ))}
                  </div>
                </footer>
              </div>
            </div>

            <button
              className={`${styles.arrowBtn} ${styles.arrowBtnRight}`}
              onClick={handleNext}
            >
              <ChevronRight size={48} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
