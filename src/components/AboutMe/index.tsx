import styles from "./styles.module.css";

import fotoSavio from "@/../public/ProfileImages/savio-anjos.jpeg";

import Image from "next/image";

import { Code } from "react-feather";

export default function AboutMe() {
  return (
    <main className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>Sobre Mim</h1>
      </div>
      <section>
        <section className={styles.content}>
          <div className={styles.containerRobot}>
            <div className={styles.robot}></div>
          </div>

          <div className={styles.skills}>
            <div className={styles.user}>
              <div className={styles.perfil}>
                <Image
                  src={fotoSavio}
                  alt="Sávio Anjos"
                  className={styles.perfilImagem}
                  priority
                />
              </div>
            </div>

            <div>
              <h2 className={styles.subTitle}>Sávio Anjos</h2>
            </div>

            <div className={styles.containerBarSubTitle}>
              <div className={styles.barSubTitle}></div>
            </div>

            <div className={styles.profession}>
              <h3>Software Developer</h3>
            </div>

            <div className={styles.containerBarProfession}>
              <div className={styles.barProfession}></div>
            </div>

            <div className={styles.containerList}>
              <div className={styles.list}>
                <Code className={styles.icon} /> <p>Fulll-Satack Developer</p>
              </div>
              <div className={styles.list}>
                <Code className={styles.icon} /> <p> 2+ anos de experiência </p>
              </div>
              <div className={styles.list}>
                <Code className={styles.icon} /> <p> 2+ anos de experiência </p>
              </div>
              <div className={styles.list}>
                <Code className={styles.icon} /> <p> 2+ anos de experiência </p>
              </div>
            </div>

            <div className={styles.containerTechnologies}>
              <div className={styles.titleTechnologies}>
                <Code className={styles.icon} />
                <h3>Tecnologias Principais</h3>
              </div>

              <div className={styles.containerOptionsTechnologies}>
                <div className={styles.technologies}>
                  <p className={styles.coreTechnologies}>JavaScript</p>
                  <p
                    className={`${styles.coreTechnologies} ${styles.TechnologiesDifferential}`}
                  >
                    JavaScript
                  </p>
                  <p className={styles.coreTechnologies}>JavaScript</p>
                </div>
              </div>

              <div className={styles.containerBarTechnologies}>
                <div className={styles.barTechnologies}></div>
              </div>
            </div>

            <div className={styles.containerButton}>
              <button className={styles.button}>Explorar projetos</button>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
