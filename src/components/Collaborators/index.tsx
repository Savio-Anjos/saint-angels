import { FiArrowRight } from "react-icons/fi";
import Image from "next/image";
import styles from "./styles.module.css";
import { CollaboratorCard } from "../ColaboratorCard";

interface Collaborator {
  name: string;
  role: string;
  description: string;
  link: string;
  profileImage: string;
}

export function Collaborators() {
  const collaborators: Collaborator[] = [
    {
      name: "Sávio Anjos",
      role: "Desenvolvedor full-stack",
      description:
        "Olá, sou Sávio, Desenvolvedor Full Stack apaixonado por tecnologia e inovação. A programação é mais do que um trabalho para mim — é a forma como transformo ideias em realidade, linha por linha.",
      link: "#",
      profileImage: "/ProfileImages/savio-anjos.jpeg",
    },
    {
      name: "Mônica Anjos",
      role: "UI/UX Designer",
      description:
        "Olá, sou Mônica, Designer UI/UX apaixonada por criar experiências digitais intuitivas e impactantes! Transformo ideias complexas em soluções visuais simples e funcionais.",
      link: "#",
      profileImage: "/ProfileImages/monica-anjos.jpeg",
    },
    {
      name: "Eduardo Anjos",
      role: "Desenvolvedor Front-end",
      description:
        "Olá, sou Eduardo, Desenvolvedor Front-end apaixonado por criar interfaces digitais incríveis e responsivas. Para mim, o front-end é onde a tecnologia ganha vida.",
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
        {collaborators.map((collaborator, index) => (
          <CollaboratorCard key={index} {...collaborator} />
        ))}
      </div>

      <div className={styles.containerDoubt}>
        <h3 className={styles.doubt}>
          Quer trabalhar conosco <span className={styles.differential}>?</span>
        </h3>

        <div className={styles.buttonContainer}>
          <div>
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
