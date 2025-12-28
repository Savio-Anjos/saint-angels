"use client";

import { FiArrowRight } from "react-icons/fi";
import styles from "./styles.module.css";
import { useRouter } from "next/navigation";
import { CollaboratorCard } from "../ColaboratorCard";
import { useEffect, useMemo, useRef, useState } from "react";

interface Collaborator {
  name: string;
  username: string;
  role: string;
  description: string;
  link: string;
  profileImage: string;
}

export function Collaborators() {
  const router = useRouter();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  const collaborators: Collaborator[] = [
    {
      name: "Sávio Anjos",
      username: "savioanjos",
      role: "Desenvolvedor full-stack",
      description:
        "Sávio Anjos é um Desenvolvedor Full Stack altamente dedicado, com uma paixão inabalável pela tecnologia e inovação.",
      link: "#",
      profileImage: "/ProfileImages/savio-anjos.jpeg",
    },
    {
      name: "Mônica Anjos",
      username: "monicaanjos",
      role: "UI/UX Designer",
      description: "Mônica Anjos é uma Designer UI/UX talentosa e visionária.",
      link: "#",
      profileImage: "/ProfileImages/monica-anjos.jpeg",
    },
    {
      name: "Eduardo Anjos",
      username: "eduardoanjos",
      role: "Desenvolvedor Front-end",
      description:
        "Olá, sou Eduardo Cauã, Desenvolvedor Front-end apaixonado por criar interfaces digitais incríveis.",
      link: "#",
      profileImage: "/ProfileImages/eduardo-anjos.jpeg",
    },
  ];

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1150);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const carouselData = useMemo(() => {
    return isMobile ? [...collaborators, ...collaborators] : collaborators;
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

  useEffect(() => {
    if (!isMobile || !carouselRef.current) return;

    const container = carouselRef.current;

    const interval = setInterval(() => {
      const cardWidth = container.firstElementChild?.clientWidth || 0;
      container.scrollBy({ left: cardWidth, behavior: "smooth" });

      const maxScroll = container.scrollWidth / 2 - container.clientWidth;

      if (container.scrollLeft >= maxScroll) {
        setTimeout(() => {
          container.scrollLeft = 0;
        }, 300);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isMobile]);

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
                <CollaboratorCard {...collaborator} />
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
