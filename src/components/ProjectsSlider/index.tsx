"use client";

import styles from "./styles.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import { useScreenWidth } from "@/Hook/hook";

interface ProjectCard {
  title: string;
  description: string;
  techs: string[];
  images: string[];
}

interface ProjectsSliderProps {
  cards: ProjectCard[];
}

export function ProjectsSlider({ cards }: ProjectsSliderProps) {
  return (
    <Swiper
      modules={[Navigation]}
      navigation
      slidesPerView={1}
      loop={false}
      className={styles.projectsSwiper}
    >
      {cards.map((card, idx) => {
        const { isVisible, ref } = useScreenWidth(0);
        const direction = idx % 2 === 0 ? "from-left" : "from-right";

        return (
          <SwiperSlide key={idx}>
            <section
              ref={ref}
              className={`
                ${styles.content}
                reveal
                ${direction}
                ${isVisible ? "show" : ""}
              `}
            >
              <div className={styles.carouselContainer}>
                <div className={styles.carousel}>
                  <Swiper
                    modules={[Autoplay, EffectFade]}
                    slidesPerView={1}
                    loop
                    effect="fade"
                    speed={1500}
                    fadeEffect={{ crossFade: true }}
                    autoplay={{
                      delay: 3000,
                      disableOnInteraction: true,
                    }}
                    className={styles.innerSwiper}
                  >
                    {card.images.map((imageSrc, imageIdx) => (
                      <SwiperSlide key={imageIdx} className={styles.slide}>
                        <section>
                          <Image
                            className={styles.projectImage}
                            src={imageSrc}
                            alt={`${card.title} - Imagem ${imageIdx + 1}`}
                            width={1600}
                            height={1200}
                          />

                          <div
                            className={`${styles.footerContainer} ${styles.footerInCard}`}
                          >
                            <div className={styles.footer}>
                              {card.techs.map((tech, techIdx) => (
                                <span key={techIdx}>
                                  {tech}
                                  {techIdx < card.techs.length - 1 && (
                                    <div className={styles.point}></div>
                                  )}
                                </span>
                              ))}
                            </div>
                          </div>
                        </section>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>

              <div className={styles.containerText}>
                <div className={styles.text}>
                  <div className={styles.subTitle}>
                    <h2>{card.title}</h2>
                  </div>

                  <p className={styles.description}>{card.description}</p>

                  <button className={styles.button}>Ver mais do projeto</button>

                  <div
                    className={`${styles.footerContainer} ${styles.footerInText}`}
                  >
                    <div className={styles.footer}>
                      {card.techs.map((tech, techIdx) => (
                        <span key={techIdx}>
                          {tech}
                          {techIdx < card.techs.length - 1 && (
                            <div className={styles.point}></div>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}
