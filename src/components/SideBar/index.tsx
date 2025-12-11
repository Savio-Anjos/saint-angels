import { ReactNode } from "react";
import styles from "./styles.module.css";
import Image from "next/image";

import logoSaintAngels from "@/../public/logo-saintangels.svg";
import fotoSavio from "@/../public/ProfileImages/savio-anjos.jpeg";

import {
  Instagram,
  Linkedin,
  GitHub,
  Home,
  Code,
  User,
  FileText,
  Map,
  BookOpen,
  CheckSquare,
} from "react-feather";

interface SideBarProps {
  children: ReactNode;
}

export default function SideBar({ children }: SideBarProps) {
  return (
    <div style={{ display: "flex" }}>
      <main className={styles.container}>
        <section className={styles.content}>
          <section className={styles.component}>
            <div className={styles.containerPerfil}>
              <div className={styles.perfil}>
                <Image
                  src={fotoSavio}
                  alt="Sávio Anjos"
                  className={styles.perfilImagem}
                  priority
                />
              </div>
            </div>

            <div className={styles.containerTitle}>
              <h2 className={styles.title}>Sávio Anjos</h2>
            </div>

            <div className={styles.containerSocialMedia}>
              <div className={styles.socialMedia}>
                <Instagram className={styles.social} />
              </div>

              <div className={styles.socialMedia}>
                <Linkedin className={styles.social} />
              </div>

              <div className={styles.socialMedia}>
                <GitHub className={styles.social} />
              </div>
            </div>

            <div className={styles.containerOptions}>
              <div className={styles.containerIcons}>
                <Home className={styles.icon} />
                <p className={styles.description}>Sobre mim</p>
              </div>

              <div className={styles.containerIcons}>
                <Code className={styles.icon} />
                <p className={styles.description}>Skills</p>
              </div>

              <div className={styles.containerIcons}>
                <FileText className={styles.icon} />
                <p className={styles.description}>Experiências</p>
              </div>

              <div className={styles.containerIcons}>
                <Map className={styles.icon} />
                <p className={styles.description}>Projetos realizados</p>
              </div>

              <div className={styles.containerIcons}>
                <BookOpen className={styles.icon} />
                <p className={styles.description}>Formações</p>
              </div>

              <div className={styles.containerIcons}>
                <CheckSquare className={styles.icon} />
                <p className={styles.description}>Certificados</p>
              </div>

              <div className={styles.containerIcons}>
                <User className={styles.icon} />
                <p className={styles.description}>Contato</p>
              </div>

              <div className={styles.logoContainer}>
                <Image
                  className={styles.logo}
                  src={logoSaintAngels}
                  alt="image-logo"
                  priority
                />
              </div>
            </div>
          </section>
        </section>
      </main>

      <div
        style={{
          marginLeft: "25rem",
          width: "100%",
        }}
      >
        {children}
      </div>
    </div>
  );
}
