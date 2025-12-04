"use client";

import styles from "./styles.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { PlayCircle } from "react-feather";
import { Navigation } from "swiper/modules";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";

export function OurProjects() {
  const cards = [
    {
      title: "Composisound",
      description:
        "O Composisound é uma plataforma interativa para criação, gerenciamento e compartilhamento de composições musicais. Oferece ferramentas intuitivas para composição, edição, visualização de partituras e colaboração, atendendo músicos de todos os níveis e estilos.",
      techs: ["Typescript", "Javascript", "Nodejs", "React"],
    },
    {
      title: "MusicAI",
      description:
        "Plataforma com IA para auxiliar músicos a compor melodias e harmonias automaticamente.",
      techs: ["Python", "TensorFlow", "React", "FastAPI"],
    },
    {
      title: "SoundShare",
      description:
        "Rede social para músicos compartilharem composições, colaborações e gravações em tempo real.",
      techs: ["Next.js", "Typescript", "Firebase", "Tailwind"],
    },
    {
      title: "BeatMaker Pro",
      description:
        " Ideal para quem deseja produzir rapidamente sem abrir mão da criatividade Ferramenta de criação de batidas com loops, samples e efeitos prontos para uso, permitindo explorar diferentes estilos musicais. Ideal para quem deseja produzir rapidamente sem abrir mão da criatividade Ferramenta de criação de batidas com loops, samples e efeitos prontos para uso, permitindo explorar diferentes estilos musicais. Ideal para quem deseja produzir rapidamente sem abrir mão da criatividade.",
      techs: ["Javascript", "WebAudio API", "React", "Redux"],
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.pageTitle}>Nossos projetos</h1>
      </div>
      <div className={styles.subContainer}>
        {/* SWIPER EXTERNO (setas vão funcionar AQUI) */}
        <Swiper
          modules={[Navigation]}
          navigation={true}
          loop={false}
          slidesPerView={1}
          className={styles.projectsSwiper} // ★ IMPORTANTE ★
        >
          {cards.map((card, idx) => (
            <SwiperSlide key={idx} className={styles.swiperSlide}>
              <section className={styles.content}>
                {/* SWIPER INTERNO (NÃO RECEBE NADA DE SETA) */}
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
                      <SwiperSlide className={styles.slide}>
                        {/* <PlayCircle className={styles.playCircle} /> */}
                        <section className={styles.containerImage}>
                          <Image
                            className={styles.projectImage}
                            src="/banner-composisound.png"
                            alt="Project Image"
                            width={1600}
                            height={1200}
                          />

                          <div className={styles.footerContainer}>
                            <div className={styles.footer}>
                              {card.techs.map((t, i) => (
                                <span key={i}>
                                  {t}
                                  {i < card.techs.length - 1 && (
                                    <div className={styles.point}></div>
                                  )}
                                </span>
                              ))}
                            </div>
                          </div>
                        </section>
                      </SwiperSlide>

                      <SwiperSlide className={styles.slide}>
                        {/* <PlayCircle className={styles.playCircle} /> */}
                        <section className={styles.containerImage}>
                          <Image
                            className={styles.projectImage}
                            src="/banner-composisound-compositions.png"
                            alt="Project Image"
                            width={1600}
                            height={1200}
                          />

                          <div className={styles.footerContainer}>
                            <div className={styles.footer}>
                              {card.techs.map((t, i) => (
                                <span key={i}>
                                  {t}
                                  {i < card.techs.length - 1 && (
                                    <div className={styles.point}></div>
                                  )}
                                </span>
                              ))}
                            </div>
                          </div>
                        </section>
                      </SwiperSlide>

                      <SwiperSlide className={styles.slide}>
                        {/* <PlayCircle className={styles.playCircle} /> */}
                        <section className={styles.containerImage}>
                          <Image
                            className={styles.projectImage}
                            src="/banner-composisound-contact.png"
                            alt="Project Image"
                            width={1600}
                            height={1200}
                          />

                          <div className={styles.footerContainer}>
                            <div className={styles.footer}>
                              {card.techs.map((t, i) => (
                                <span key={i}>
                                  {t}
                                  {i < card.techs.length - 1 && (
                                    <div className={styles.point}></div>
                                  )}
                                </span>
                              ))}
                            </div>
                          </div>
                        </section>
                      </SwiperSlide>
                    </Swiper>
                  </div>
                </div>
                <div className={styles.text}>
                  <div className={styles.subTitle}>
                    <h2>{card.title}</h2>
                  </div>
                  <p className={styles.description}>{card.description}</p>

                  <div className={styles.containerButton}>
                    <button className={styles.button}>
                      Ver mais do projeto
                    </button>
                  </div>
                </div>
              </section>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
