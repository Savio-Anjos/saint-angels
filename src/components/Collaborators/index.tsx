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

  const collaborators: Collaborator[] = [
    {
      name: "Sávio Anjos",
      username: "savioanjos",
      role: "Desenvolvedor full-stack",
      description:
        "Sávio Anjos é um Desenvolvedor Full Stack altamente dedicado, com uma paixão inabalável pela tecnologia e inovação. Ele transforma ideias complexas em soluções robustas e escaláveis.",
      link: "#",
      profileImage: "/ProfileImages/savio-anjos.jpeg",
    },
    {
      name: "Mônica Anjos",
      username: "monicaanjos",
      role: "UI/UX Designer",
      description:
        "Mônica Anjos é uma Designer UI/UX talentosa e visionária, especializada em criar experiências digitais intuitivas.",
      link: "#",
      profileImage: "/ProfileImages/monica-anjos.jpeg",
    },
    {
      name: "Eduardo Anjos",
      username: "eduardoanjos",
      role: "Desenvolvedor Front-end",
      description:
        "Olá, sou Eduardo Cauã, Desenvolvedor Front-end apaixonado por criar interfaces digitais incríveis e responsivas. Para mim, o front-end é onde a tecnologia ganha vida.",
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
  }, [isMobile, collaborators]);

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
        {carouselData.map((collaborator, index) => (
          <div
            key={`${collaborator.username}-${index}`}
            className={styles.carouselItem}
          >
            <CollaboratorCard {...collaborator} />
          </div>
        ))}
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
