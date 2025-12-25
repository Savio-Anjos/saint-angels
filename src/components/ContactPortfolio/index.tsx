"use client";

import { useState } from "react";
import styles from "./styles.module.css";
import { Mail, Phone, Instagram, Linkedin, GitHub } from "react-feather";
import { useScreenWidth } from "@/Hook/hook";

export default function ContactPortfolio() {
  const isWideScreen = useScreenWidth(1600);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [generalError, setGeneralError] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [messageError, setMessageError] = useState("");

  const handleSubmit = () => {
    let hasError = false;

    setGeneralError("");
    setNameError("");
    setEmailError("");
    setMessageError("");

    if (!name && !email && !message) {
      setGeneralError("Preencha todos os campos.");
      return;
    }

    if (!name) {
      setNameError("O nome é obrigatório.");
      hasError = true;
    }

    if (!email) {
      setEmailError("O email é obrigatório.");
      hasError = true;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Digite um email válido.");
      hasError = true;
    }

    if (!message) {
      setMessageError("A mensagem não pode ficar vazia.");
      hasError = true;
    }

    if (hasError) return;

    console.log({ name, email, message });

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <main className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>
          Vamos conectar<span className={styles.differential}>?</span>
        </h1>
      </div>

      <section className={styles.content}>
        {/* ==== OPÇÕES DE CONTATO ==== */}
        <div className={styles.optioncontact}>
          <div className={styles.containerEmail}>
            <div className={styles.containerTitleEmail}>
              <h3 className={styles.titleEmail}>Email</h3>
            </div>

            <div className={styles.email}>
              <Mail />
              <p>savioanjos2020@gmail.com</p>
            </div>
          </div>

          <div className={styles.containerPhone}>
            <div className={styles.containerTitleWhatsApp}>
              <h3>WhatsApp</h3>
            </div>

            <div className={styles.whatsApp}>
              <Phone />
              <p>99999999999999</p>
            </div>
          </div>

          {isWideScreen && (
            <div className={styles.socialMedia}>
              <h3 className={styles.titleSocial}>Minhas Redes</h3>

              <div className={styles.containerSocial}>
                <a
                  href="https://github.com/Savio-Anjos"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHub className={styles.social} />
                </a>

                <a
                  href="https://www.linkedin.com/in/savio-anjos/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className={styles.social} />
                </a>

                <a
                  href="https://www.instagram.com/savioanjos.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className={styles.social} />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* ==== CARD FORMULÁRIO ==== */}
        <div className={styles.cardContact}>
          {generalError && (
            <div className={styles.errorBox}>{generalError}</div>
          )}

          <div className={styles.containerSubTitle}>
            <h2 className={styles.subTitle}>Escreva uma mensagem</h2>
          </div>

          <div className={styles.containerInputs}>
            {nameError && (
              <span className={styles.fieldError}>{nameError}</span>
            )}
            <input
              className={`${styles.inputName} ${
                nameError ? styles.inputError : ""
              }`}
              placeholder="Digite seu nome completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            {emailError && (
              <span className={styles.fieldError}>{emailError}</span>
            )}
            <input
              className={`${styles.inputEmail} ${
                emailError ? styles.inputError : ""
              }`}
              placeholder="Seu E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {messageError && (
              <span className={styles.fieldError}>{messageError}</span>
            )}
            <textarea
              className={`${styles.inputMessage} ${
                messageError ? styles.inputError : ""
              }`}
              placeholder="Escreva sua mensagem aqui..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <div className={styles.containerButton}>
              <button className={styles.button} onClick={handleSubmit}>
                Enviar Mensagem
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
