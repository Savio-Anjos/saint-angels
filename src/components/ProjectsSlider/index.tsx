"use client";

import styles from "./styles.module.css"; // Assumindo o mesmo CSS module
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";

interface ProjectCard {
  title: string;
  description: string;
  techs: string[];
  images: string[]; // Novo campo para imagens dinâmicas
}

interface ProjectsSliderProps {
  cards: ProjectCard[];
}

export function ProjectsSlider({ cards }: ProjectsSliderProps) {
  return (
    <Swiper
      modules={[Navigation]}
      navigation={true}
      loop={false}
      slidesPerView={1}
      className={styles.projectsSwiper}
    >
      {cards.map((card, idx) => (
        <SwiperSlide key={idx} className={styles.swiperSlide}>
          <section className={styles.content}>
            {/* Swiper interno para imagens */}
            <div className={styles.carouselContainer}>
              <div className={styles.carousel}>
                <Swiper
                  modules={[Autoplay, EffectFade]}
                  slidesPerView={1}
                  loop={true}
                  effect="fade"
                  speed={1500}
                  fadeEffect={{
                    crossFade: true,
                  }}
                  autoplay={{
                    delay: 3000,
                    disableOnInteraction: true,
                  }}
                  className={styles.innerSwiper}
                >
                  {card.images.map((imageSrc, imageIdx) => (
                    <SwiperSlide key={imageIdx} className={styles.slide}>
                      <section className={styles.containerImage}>
                        <Image
                          className={styles.projectImage}
                          src={imageSrc}
                          alt={`${card.title} - Imagem ${imageIdx + 1}`}
                          width={1600}
                          height={1200}
                        />

                        <div className={styles.footerContainer}>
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

            {/* Conteúdo de texto */}
            <div className={styles.text}>
              <div className={styles.subTitle}>
                <h2>{card.title}</h2>
              </div>
              <p className={styles.description}>{card.description}</p>

              <div className={styles.containerButton}>
                <button className={styles.button}>Ver mais do projeto</button>
              </div>
            </div>
          </section>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
