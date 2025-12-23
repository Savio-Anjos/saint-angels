"use client";

import { OptionStack } from "@/components/OptionStack";
import styles from "./page.module.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

import { useScreenWidth } from "@/Hook/hook";

const stacksData = [
  {
    id: "design",
    title: "Design",
    description:
      "Transformamos ideias em experiências digitais inesquecíveis por meio de UI/UX Design completo. Criamos interfaces intuitivas, acessíveis e centradas no usuário.",
    headerClass: styles.containerDesign,
    textClass: styles.design,
    descriptionBg: "var(--color-purple-400)",
  },
  {
    id: "frontend",
    title: "Front - end",
    description:
      "Construímos interfaces modernas, rápidas e totalmente responsivas com React, Next.js e TypeScript.",
    headerClass: styles.containerFront,
    textClass: styles.front,
    descriptionBg: "var(--color-green-400)",
  },
  {
    id: "backend",
    title: "Back - end",
    description:
      "Desenvolvemos APIs seguras, escaláveis e de alta performance com Node.js e bancos modernos.",
    headerClass: styles.containerBack,
    textClass: styles.back,
    descriptionBg: "var(--color-green-300)",
  },
];

export default function WorkWithUs() {
  const showForm = useScreenWidth(1200);

  return (
    <>
      <main className={styles.containerHeader}>
        <Header />

        <main className={styles.container} id="workwithus">
          <section className={styles.content}>
            <section className={styles.cardOption}>
              <div className={styles.containerTitleOpition}>
                <h1 className={styles.titleOpition}>Nossas Stacks</h1>
              </div>

              <OptionStack stacks={stacksData} />
            </section>

            {showForm && (
              <section className={styles.cardList}>
                <div className={styles.containerTitleList}>
                  <h1 className={styles.titleList}>Trabalhe conosco</h1>
                </div>

                <div className={styles.containerList}>
                  <input
                    type="text"
                    className={styles.list}
                    placeholder="Nome"
                  />
                  <input
                    type="email"
                    className={styles.list}
                    placeholder="Email"
                  />
                  <input
                    type="text"
                    className={styles.list}
                    placeholder="Cargo desejado"
                  />
                  <input
                    type="text"
                    className={styles.list}
                    placeholder="Linkedin"
                  />
                  <input
                    type="url"
                    className={styles.list}
                    placeholder="Link do portfólio/Github"
                  />

                  <div className={styles.fakeFileInput}>
                    <span id="fileText">Currículo</span>
                    <input
                      type="file"
                      className={styles.realFileInput}
                      id="curriculo"
                      accept=".pdf,.doc,.docx"
                    />
                  </div>

                  <input
                    type="text"
                    className={`${styles.list} ${styles.inputText}`}
                    placeholder="Resumo das qualificações"
                  />
                </div>

                <button className={styles.button}>Enviar</button>
              </section>
            )}
          </section>
        </main>
      </main>

      <Footer />
    </>
  );
}
