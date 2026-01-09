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
  const showStacksTitle = useScreenWidth(1500); // ← aqui definimos que o título só aparece acima de 1500px

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [summary, setSummary] = useState("");

  const [hasSelectedRole, setHasSelectedRole] = useState(false);
  const [generalError, setGeneralError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isFormComplete =
    name.trim() !== "" &&
    email.trim() !== "" &&
    role !== "" &&
    linkedin.trim() !== "" &&
    portfolio.trim() !== "" &&
    resume !== null &&
    summary.trim() !== "";

  const validateField = (field: string, value: any) => {
    setErrors((prev) => {
      const updated = { ...prev };
      switch (field) {
        case "name":
          value
            ? delete updated.name
            : (updated.name = "O nome é obrigatório.");
          break;
        case "email":
          if (!value) {
            updated.email = "O email é obrigatório.";
          } else if (!/\S+@\S+\.\S+/.test(value)) {
            updated.email = "Digite um email válido.";
          } else {
            delete updated.email;
          }
          break;
        case "role":
          value
            ? delete updated.role
            : (updated.role = "Informe o cargo desejado.");
          break;
        case "linkedin":
          value
            ? delete updated.linkedin
            : (updated.linkedin = "Informe seu LinkedIn.");
          break;
        case "portfolio":
          value
            ? delete updated.portfolio
            : (updated.portfolio = "Informe o link do portfólio ou GitHub.");
          break;
        case "resume":
          value
            ? delete updated.resume
            : (updated.resume = "Envie seu currículo.");
          break;
        case "summary":
          value
            ? delete updated.summary
            : (updated.summary = "Escreva um resumo das qualificações.");
          break;
      }
      return updated;
    });
    if (generalError) setGeneralError("");
  };

  const handleRoleChange = (value: string) => {
    if (value !== "") {
      setHasSelectedRole(true);
    }
    setRole(value);
    validateField("role", value);
  };

  const handleSubmit = () => {
    if (!isFormComplete) {
      setGeneralError("Preencha todos os campos do formulário.");
      return;
    }

    console.log({ name, email, role, linkedin, portfolio, resume, summary });

    setName("");
    setEmail("");
    setRole("");
    setLinkedin("");
    setPortfolio("");
    setResume(null);
    setSummary("");
    setHasSelectedRole(false);
    setErrors({});
    setGeneralError("");
  };

  return (
    <>
      <main className={styles.containerHeader}>
        <Header />

        <main className={styles.container} id="workwithus">
          <section className={styles.content}>
            <section className={styles.cardOption}>
              <div className={styles.containerTitleOpition}>
                {showStacksTitle && (
                  <h1 className={styles.titleOpition}>Nossas Stacks</h1>
                )}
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
                    onChange={(e) => {
                      setName(e.target.value);
                      validateField("name", e.target.value);
                    }}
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
                    onChange={(e) => {
                      setEmail(e.target.value);
                      validateField("email", e.target.value);
                    }}
                  />

                  {errors.role && (
                    <span className={styles.fieldError}>{errors.role}</span>
                  )}
                  <select
                    className={`${styles.list} ${
                      errors.role ? styles.inputError : ""
                    }`}
                    value={role}
                    onChange={(e) => handleRoleChange(e.target.value)}
                  >
                    <option value="" disabled={hasSelectedRole}>
                      Cargo desejado
                    </option>
                    <option
                      className={styles.responsibility}
                      value="ui/ux-design"
                    >
                      UI/UX Design
                    </option>
                    <option
                      className={styles.responsibility}
                      value="desenvolvedor-front-end"
                    >
                      Desenvolvedor Front-End
                    </option>
                    <option
                      className={styles.responsibility}
                      value="desenvolvedor-back-end"
                    >
                      Desenvolvedor Back-End
                    </option>
                  </select>

                  {errors.linkedin && (
                    <span className={styles.fieldError}>{errors.linkedin}</span>
                  )}
                  <input
                    className={`${styles.list} ${
                      errors.linkedin ? styles.inputError : ""
                    }`}
                    placeholder="LinkedIn"
                    value={linkedin}
                    onChange={(e) => {
                      setLinkedin(e.target.value);
                      validateField("linkedin", e.target.value);
                    }}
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
                    onChange={(e) => {
                      setPortfolio(e.target.value);
                      validateField("portfolio", e.target.value);
                    }}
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
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setResume(file);
                        validateField("resume", file);
                      }}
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
                    onChange={(e) => {
                      setSummary(e.target.value);
                      validateField("summary", e.target.value);
                    }}
                  />
                </div>

                <div className={styles.containerButton}>
                  <button
                    className={styles.button}
                    onClick={handleSubmit}
                    disabled={!isFormComplete}
                  >
                    Enviar
                  </button>
                </div>
              </section>
            )}
          </section>
        </main>
      </main>

      <Footer />
    </>
  );
}
