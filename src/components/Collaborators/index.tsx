"use client";

import { FiArrowRight } from "react-icons/fi";
import Image from "next/image";
import styles from "./styles.module.css";

import { useRouter } from "next/navigation";
import { CollaboratorCard } from "../ColaboratorCard";
import { useScreenWidth } from "@/Hook/hook";

export function Collaborators() {
  const router = useRouter();

  interface Collaborator {
    name: string;
    username: string;
    role: string;
    description: string;
    link: string;
    profileImage: string;
  }

  const collaborators: Collaborator[] = [
    {
      name: "Sávio Anjos",
      username: "savioanjos",
      role: "Desenvolvedor full-stack",
      description:
        "Sávio Anjos é um Desenvolvedor Full Stack altamente dedicado, com uma paixão inabalável pela tecnologia e inovação. Ele transforma ideias complexas em soluções robustas e escaláveis, linha por linha, sempre priorizando a eficiência e a criatividade em cada projeto que assume.",
      link: "#",
      profileImage: "/ProfileImages/savio-anjos.jpeg",
    },
    {
      name: "Mônica Anjos",
      username: "monicaanjos",
      role: "UI/UX Designer",
      description:
        "Mônica Anjos é uma Designer UI/UX talentosa e visionária, especializada em criar experiências digitais intuitivas, envolventes e impactantes. Com um olhar aguçado para detalhes, ela converte conceitos abstratos em interfaces visuais elegantes, simples e altamente funcionais, elevando a interação do usuário a um novo patamar.",
      link: "#",
      profileImage: "/ProfileImages/monica-anjos.jpeg",
    },
    {
      name: "Eduardo Anjos",
      username: "eduardoanjos",
      role: "Desenvolvedor Front-end",
      description:
        "Eduardo Anjos é um Desenvolvedor Front-end criativo e meticuloso, com expertise em construir interfaces digitais impressionantes, responsivas e acessíveis. Para ele, o front-end representa o ponto de encontro perfeito entre tecnologia e design, onde ele dá vida a conceitos inovadores que cativam e facilitam a navegação dos usuários.",
      link: "#",
      profileImage: "/ProfileImages/eduardo-anjos.jpeg",
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>Colaboradores</h1>
      </div>

      <div className={styles.content}>
        {collaborators.map((collaborator, index) => {
          const { ref, isVisible } = useScreenWidth(0);
          const direction = index % 2 === 0 ? "from-right" : "from-left";

          return (
            <div
              key={index}
              ref={ref}
              className={`reveal ${direction} ${isVisible ? "show" : ""}`}
            >
              <CollaboratorCard {...collaborator} />
            </div>
          );
        })}
      </div>

      <div className={styles.containerDoubt}>
        <h3 className={styles.doubt}>
          Quer trabalhar conosco <span className={styles.differential}>?</span>
        </h3>

        <div className={styles.buttonContainer}>
          <div onClick={() => router.push("/work-with-us")}>
            <span className={styles.button}>Começar agora</span>
          </div>
          <div className={styles.space}> </div>
          <div>
            <FiArrowRight className={styles.FiArrowRight} />
          </div>
        </div>
      </div>
    </div>
  );
}
