"use client";

import { useState } from "react";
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

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [summary, setSummary] = useState("");

  const [generalError, setGeneralError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {};

    setGeneralError("");
    setErrors({});

    if (
      !name &&
      !email &&
      !role &&
      !linkedin &&
      !portfolio &&
      !resume &&
      !summary
    ) {
      setGeneralError("Preencha todos os campos do formulário.");
      return;
    }

    if (!name) newErrors.name = "O nome é obrigatório.";
    if (!email) {
      newErrors.email = "O email é obrigatório.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Digite um email válido.";
    }

    if (!role) newErrors.role = "Informe o cargo desejado.";
    if (!linkedin) newErrors.linkedin = "Informe seu LinkedIn.";
    if (!portfolio)
      newErrors.portfolio = "Informe o link do portfólio ou GitHub.";
    if (!resume) newErrors.resume = "Envie seu currículo.";
    if (!summary) newErrors.summary = "Escreva um resumo das qualificações.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log({
      name,
      email,
      role,
      linkedin,
      portfolio,
      resume,
      summary,
    });

    setName("");
    setEmail("");
    setRole("");
    setLinkedin("");
    setPortfolio("");
    setResume(null);
    setSummary("");
  };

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

                {generalError && (
                  <div className={styles.errorBox}>{generalError}</div>
                )}

                <div className={styles.containerList}>
                  {errors.name && (
                    <span className={styles.fieldError}>{errors.name}</span>
                  )}
                  <input
                    className={`${styles.list} ${
                      errors.name ? styles.inputError : ""
                    }`}
                    placeholder="Nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />

                  {errors.email && (
                    <span className={styles.fieldError}>{errors.email}</span>
                  )}
                  <input
                    type="email"
                    className={`${styles.list} ${
                      errors.email ? styles.inputError : ""
                    }`}
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  {errors.role && (
                    <span className={styles.fieldError}>{errors.role}</span>
                  )}
                  <input
                    className={`${styles.list} ${
                      errors.role ? styles.inputError : ""
                    }`}
                    placeholder="Cargo desejado"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  />

                  {errors.linkedin && (
                    <span className={styles.fieldError}>{errors.linkedin}</span>
                  )}
                  <input
                    className={`${styles.list} ${
                      errors.linkedin ? styles.inputError : ""
                    }`}
                    placeholder="LinkedIn"
                    value={linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                  />

                  {errors.portfolio && (
                    <span className={styles.fieldError}>
                      {errors.portfolio}
                    </span>
                  )}
                  <input
                    className={`${styles.list} ${
                      errors.portfolio ? styles.inputError : ""
                    }`}
                    placeholder="Link do portfólio/Github"
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                  />

                  {errors.resume && (
                    <span className={styles.fieldError}>{errors.resume}</span>
                  )}
                  <div
                    className={`${styles.fakeFileInput} ${
                      errors.resume ? styles.inputError : ""
                    }`}
                  >
                    <span>{resume ? resume.name : "Currículo"}</span>
                    <input
                      type="file"
                      className={styles.realFileInput}
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setResume(e.target.files?.[0] || null)}
                    />
                  </div>

                  {errors.summary && (
                    <span className={styles.fieldError}>{errors.summary}</span>
                  )}
                  <input
                    className={`${styles.list} ${styles.inputText} ${
                      errors.summary ? styles.inputError : ""
                    }`}
                    placeholder="Resumo das qualificações"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                  />
                </div>

                <button className={styles.button} onClick={handleSubmit}>
                  Enviar
                </button>
              </section>
            )}
          </section>
        </main>
      </main>

      <Footer />
    </>
  );
}
