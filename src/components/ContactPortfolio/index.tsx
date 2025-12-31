"use client";

import { useState, useEffect } from "react";
import styles from "./styles.module.css";
import { Mail, Phone, Instagram, Linkedin, GitHub } from "react-feather";
import { useScreenWidth } from "@/Hook/hook";
import { ContactProps } from "./types";

export default function ContactPortfolio({
  contact,
  socialLinks,
}: ContactProps) {
  const { isMatch } = useScreenWidth(1600);

  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 50);
    return () => clearTimeout(t);
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [messageError, setMessageError] = useState("");
  const [generalError, setGeneralError] = useState("");

  const isFormValid =
    name.trim() !== "" &&
    email.trim() !== "" &&
    /\S+@\S+\.\S+/.test(email) &&
    message.trim() !== "";

  const validateName = (value: string) => {
    setNameError(value.trim() ? "" : "O nome é obrigatório.");
  };

  const validateEmail = (value: string) => {
    if (!value.trim()) {
      setEmailError("O email é obrigatório.");
    } else if (!/\S+@\S+\.\S+/.test(value)) {
      setEmailError("Digite um email válido.");
    } else {
      setEmailError("");
    }
  };

  const validateMessage = (value: string) => {
    setMessageError(value.trim() ? "" : "A mensagem não pode ficar vazia.");
  };

  const handleSubmit = () => {
    if (!isFormValid) {
      setGeneralError("Preencha todos os campos corretamente para enviar.");
      return;
    }

    console.log("Mensagem enviada:", { name, email, message });

    setName("");
    setEmail("");
    setMessage("");
    setGeneralError("");
  };

  const instagram = socialLinks.find((s) => s.type === "instagram");
  const linkedin = socialLinks.find((s) => s.type === "linkedin");
  const github = socialLinks.find((s) => s.type === "github");

  return (
    <main className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>
          Vamos conectar<span className={styles.differential}>?</span>
        </h1>
      </div>

      <section className={styles.content}>
        <div
          className={styles.optioncontact}
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateX(0)" : "translateX(-120px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          {/* EMAIL */}
          <div className={styles.containerEmail}>
            <div className={styles.containerTitleEmail}>
              <h3 className={styles.titleEmail}>Email</h3>
            </div>
            <div className={styles.email}>
              <Mail />
              <p>{contact.email}</p>
            </div>
          </div>

          {/* PHONE */}
          {contact.phone && (
            <div className={styles.containerPhone}>
              <div className={styles.containerTitleWhatsApp}>
                <h3>WhatsApp</h3>
              </div>
              <div className={styles.whatsApp}>
                <Phone />
                <p>{contact.phone}</p>
              </div>
            </div>
          )}

          {/* SOCIAL */}
          {isMatch && (
            <div className={styles.socialMedia}>
              <h3 className={styles.titleSocial}>Minhas Redes</h3>
              <div className={styles.containerSocial}>
                {github && (
                  <a
                    href={github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHub className={styles.social} />
                  </a>
                )}
                {linkedin && (
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className={styles.social} />
                  </a>
                )}
                {instagram && (
                  <a
                    href={instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram className={styles.social} />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* FORM */}
        <div
          className={styles.cardContact}
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateX(0)" : "translateX(120px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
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
              onChange={(e) => {
                setName(e.target.value);
                validateName(e.target.value);
              }}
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
              onChange={(e) => {
                setEmail(e.target.value);
                validateEmail(e.target.value);
              }}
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
              onChange={(e) => {
                setMessage(e.target.value);
                validateMessage(e.target.value);
              }}
            />

            <div className={styles.containerButton}>
              <button
                className={styles.button}
                onClick={handleSubmit}
                disabled={!isFormValid}
              >
                Enviar Mensagem
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
