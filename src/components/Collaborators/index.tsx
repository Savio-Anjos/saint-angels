"use client";

import { FiArrowRight } from "react-icons/fi";
import styles from "./styles.module.css";
import { useRouter } from "next/navigation";
import { CollaboratorCard } from "../ColaboratorCard";
import { useEffect, useMemo, useRef, useState } from "react";
import { portfolios } from "@/data/portfolios/portfolios";
import { PortfolioProfile } from "@/data/portfolios/types";

interface Collaborator {
  name: string;
  username: string;
  role: string;
  description: string;
  link: string;
  profileImage: string;
}

const mapPortfolioToCollaborator = (
  portfolio: PortfolioProfile
): Collaborator => ({
  name: portfolio.personal.name,
  username: portfolio.slug,
  role: portfolio.hero.role,
  description: `${portfolio.hero.description} ${portfolio.hero.highlight}`,
  link: "#",
  profileImage: portfolio.personal.image,
});

export function Collaborators() {
  const router = useRouter();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  const collaborators: Collaborator[] = useMemo(
    () => portfolios.map(mapPortfolioToCollaborator),
    []
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1150);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const carouselData = useMemo(() => {
    return isMobile ? [...collaborators, ...collaborators] : collaborators;
  }, [isMobile, collaborators]);

  useEffect(() => {
    if (!isMobile || !carouselRef.current) return;

    const container = carouselRef.current;
    const half = container.scrollWidth / 2;

    container.scrollLeft = 0;

    const onScroll = () => {
      if (container.scrollLeft >= half) {
        container.scrollLeft -= half;
      }
    };

    container.addEventListener("scroll", onScroll);
    return () => container.removeEventListener("scroll", onScroll);
  }, [isMobile]);

  useEffect(() => {
    const elements = document.querySelectorAll(`.${styles.reveal}`);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);

            setVisibleItems((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            );
          }
        });
      },
      { threshold: 0.3 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>Colaboradores</h1>
      </div>

      <div className={styles.content} ref={carouselRef}>
        {carouselData.map((collaborator, index) => {
          const direction =
            index % 2 === 0 ? styles.fromLeft : styles.fromRight;

          return (
            <div
              className={styles.carouselItem}
              key={`${collaborator.username}-${index}`}
            >
              <div
                className={`${styles.reveal} ${direction} ${
                  visibleItems.includes(index) ? styles.show : ""
                }`}
                data-index={index}
              >
                <div className={styles.containerCard}>
                  <CollaboratorCard {...collaborator} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.containerDoubt}>
        <h3 className={styles.doubt}>
          Quer trabalhar conosco <span className={styles.differential}>?</span>
        </h3>

        <div
          className={styles.buttonContainer}
          onClick={() => router.push("/work-with-us")}
        >
          <span className={styles.button}>Começar agora</span>
          <FiArrowRight className={styles.FiArrowRight} />
        </div>
      </div>
    </section>
  );
}
