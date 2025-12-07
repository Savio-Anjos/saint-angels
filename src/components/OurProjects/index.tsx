"use client";

import styles from "./styles.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { PlayCircle } from "react-feather";
import { Navigation } from "swiper/modules";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import { ProjectsSlider } from "../ProjectsSlider";

export function OurProjects() {
  const cards = [
    {
      title: "Composisound",
      description:
        "O Composisound é uma plataforma interativa para criação, gerenciamento e compartilhamento de composições musicais. Oferece ferramentas intuitivas para composição, edição, visualização de partituras e colaboração, atendendo músicos de todos os níveis e estilos.",
      techs: ["Typescript", "Javascript", "Nodejs", "React"],
      images: [
        "/banner-composisound.png",
        "/banner-composisound-compositions.png",
        "/banner-composisound-contact.png",
      ],
    },
    {
      title: "MusicAI",
      description:
        "Plataforma com IA para auxiliar músicos a compor melodias e harmonias automaticamente.",
      techs: ["Python", "TensorFlow", "React", "FastAPI"],
      images: [
        "/banner-composisound.png",
        "/banner-composisound-compositions.png",
        "/banner-composisound-contact.png",
      ],
    },
    {
      title: "SoundShare",
      description:
        "Rede social para músicos compartilharem composições, colaborações e gravações em tempo real.",
      techs: ["Next.js", "Typescript", "Firebase", "Tailwind"],
      images: [
        "/banner-composisound.png",
        "/banner-composisound-compositions.png",
        "/banner-composisound-contact.png",
      ],
    },
    {
      title: "BeatMaker Pro",
      description:
        "Ferramenta de criação de batidas com loops, samples e efeitos prontos para uso, permitindo explorar diferentes estilos musicais. Ideal para quem deseja produzir rapidamente sem abrir mão da criatividade.",
      techs: ["Javascript", "WebAudio API", "React", "Redux"],
      images: [
        "/banner-composisound.png",
        "/banner-composisound-compositions.png",
        "/banner-composisound-contact.png",
      ],
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.pageTitle}>Nossos projetos</h1>
      </div>
      <div className={styles.subContainer}>
        <ProjectsSlider cards={cards} />
      </div>
    </div>
  );
}
