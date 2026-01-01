"use client";

import { useRef, useState, useEffect } from "react";
import styles from "./styles.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "react-feather";
import { PortfolioSliderProps } from "./types";

export function PortfolioSlider({
  projects,
  themeColors,
}: PortfolioSliderProps) {
  const swiperRef = useRef<any>(null);
  const [textIndex, setTextIndex] = useState(0);
  const [animate, setAnimate] = useState(false);
  const [buttonHover, setButtonHover] = useState(false);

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

  const containerStyle = {
    backgroundColor: themeColors?.color3 || "#0F1A27",
    opacity: 0.9,
  };

  const titleStyle = {
    color: themeColors?.color8 || "#F6F6F6",
  };

  const sideBannerStyle = {
    backgroundColor: `rgba(${parseInt(
      (themeColors?.color3 || "#0F1A27").slice(1, 3),
      16
    )}, ${parseInt(
      (themeColors?.color3 || "#0F1A27").slice(3, 5),
      16
    )}, ${parseInt((themeColors?.color3 || "#0F1A27").slice(5, 7), 16)}, 0.97)`,
    color: themeColors?.color8 || "#F6F6F6",
  };

  const dynamicTitleStyle = {
    color: themeColors?.color1 || "#27E7EC",
  };

  const bannerTextStyle = {
    color: themeColors?.color8 || "#F6F6F6",
  };

  const buttonStyle = {
    backgroundColor: themeColors?.color1 || "#27E7EC",
    color: themeColors?.color3 || "#0F1A27",
  };

  const buttonHoverStyle = {
    transform: buttonHover ? "translateY(-4px)" : "translateY(0)",
    boxShadow: buttonHover
      ? `0 10px 25px rgba(${parseInt(
          (themeColors?.color1 || "#27E7EC").slice(1, 3),
          16
        )}, ${parseInt(
          (themeColors?.color1 || "#27E7EC").slice(3, 5),
          16
        )}, ${parseInt(
          (themeColors?.color1 || "#27E7EC").slice(5, 7),
          16
        )}, 0.4)`
      : "none",
  };

  const cardFooterStyle = {
    background: `linear-gradient(to right, rgba(${parseInt(
      (themeColors?.color3 || "#0F1A27").slice(1, 3),
      16
    )}, ${parseInt(
      (themeColors?.color3 || "#0F1A27").slice(3, 5),
      16
    )}, ${parseInt(
      (themeColors?.color3 || "#0F1A27").slice(5, 7),
      16
    )}, 0.98), rgba(${parseInt(
      (themeColors?.color13 || "#1B334D").slice(1, 3),
      16
    )}, ${parseInt(
      (themeColors?.color13 || "#1B334D").slice(3, 5),
      16
    )}, ${parseInt(
      (themeColors?.color13 || "#1B334D").slice(5, 7),
      16
    )}, 0.98))`,
    color: themeColors?.color8 || "#F6F6F6",
  };

  const cardFooterDotStyle = {
    backgroundColor: themeColors?.color1 || "#27E7EC",
    width: "8px",
    height: "8px",
    borderRadius: "50%",
  };

  return (
    <main id="projects" className={styles.container} style={containerStyle}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title} style={titleStyle}>
          Projetos realizados
        </h1>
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
                strokeWidth={1.5}
                style={{ color: themeColors?.color8 || "#F6F6F6" }}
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
                <div className={styles.sideBanner} style={sideBannerStyle}>
                  <h2 className={styles.dynamicTitle} style={dynamicTitleStyle}>
                    {activeProject.title}
                  </h2>

                  <div className={styles.containerBannerText}>
                    <p className={styles.bannerText} style={bannerTextStyle}>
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
                        style={{
                          ...buttonStyle,
                          ...buttonHoverStyle,
                          transition: "all 0.3s",
                        }}
                        onMouseEnter={() => setButtonHover(true)}
                        onMouseLeave={() => setButtonHover(false)}
                      >
                        Ver mais do projeto
                      </a>
                    </div>
                  )}
                </div>

                <footer className={styles.cardFooter} style={cardFooterStyle}>
                  <div className={styles.cardFooterText}>
                    {activeProject.technologies.map((tech, index) => (
                      <div key={tech} className={styles.techItem}>
                        <span
                          className={styles.circle}
                          style={{
                            backgroundColor:
                              activeProject.circleColor ||
                              themeColors?.color1 ||
                              "#27E7EC",
                          }}
                        />

                        <span
                          key={tech}
                          style={{ color: themeColors?.color8 || "#F6F6F6" }}
                        >
                          {tech}

                          {index < activeProject.technologies.length - 1 && (
                            <span style={cardFooterDotStyle} />
                          )}
                        </span>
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
              <ChevronRight
                size={48}
                strokeWidth={1.5}
                style={{ color: themeColors?.color8 || "#F6F6F6" }}
              />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
