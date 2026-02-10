"use client";

import { useState, useEffect } from "react";
import { Mail, Phone, Instagram, Linkedin, GitHub } from "react-feather";
import styles from "./styles.module.css";
import { useScreenWidth } from "@/Hook/hook";
import { ContactProps } from "./types";

export default function ContactPortfolio({
  contact,
  socialLinks,
  themeColors,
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

  const [buttonHover, setButtonHover] = useState(false);
  const [socialHover, setSocialHover] = useState(false);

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

  const containerStyle = {
    backgroundColor: themeColors?.color15 || "#040C16",
  };

  const titleStyle = {
    color: themeColors?.color8 || "#F6F6F6",
  };

  const differentialStyle = {
    color: themeColors?.color1 || "#27E7EC",
  };

  const emailPhoneStyle = {
    backgroundColor: themeColors?.color3 || "#0F1A27",
    border: `1px solid ${themeColors?.color2 || "#7072A2"}`,
    transform: socialHover ? "scale(1.1)" : "scale(1)",
    transition: "transform 1s",
  };

  const emailWhatsAppStyle = {
    color: themeColors?.color1 || "#27E7EC",
  };

  const titleSocialStyle = {
    color: themeColors?.color8 || "#F6F6F6",
  };

  const socialStyle = {
    color: themeColors?.color8 || "#F6F6F6",
    transform: socialHover ? "scale(1.3)" : "scale(1)",
    transition: "all 0.5s",
  };

  const socialHoverStyle = {
    color: themeColors?.color4 || "#19A4B7",
  };

  const cardContactStyle = {
    backgroundColor: themeColors?.color3 || "#0F1A27",
    border: `1px solid ${themeColors?.color2 || "#7072A2"}`,
  };

  const subTitleStyle = {
    color: themeColors?.color8 || "#F6F6F6",
  };

  const inputStyle = {
    backgroundColor: themeColors?.color7 || "#CFD0D0",
    color: themeColors?.color16 || "#040C16",
    border: `1px solid ${themeColors?.color8 || "#F6F6F6"}`,
  };

  const placeholderStyle = {
    color: themeColors?.color2 || "#7072A2",
  };

  const buttonStyle = {
    background: `linear-gradient(to left, ${
      themeColors?.color1 || "#27E7EC"
    }, ${themeColors?.color4 || "#19A4B7"})`,
    color: themeColors?.color3 || "#0F1A27",
    border: `1px solid ${themeColors?.color1 || "#27E7EC"}`,
    transform: buttonHover ? "scale(1.1)" : "scale(1)",
    transition: "all 0.5s",
  };

  const buttonHoverBg = `linear-gradient(to left, ${
    themeColors?.color4 || "#19A4B7"
  }, ${themeColors?.color1 || "#27E7EC"})`;

  const fieldErrorStyle = {
    color: "#ff4d4f",
  };

  const errorBoxStyle = {
    background: "rgba(255, 77, 79, 0.15)",
    border: "1px solid #ff0000",
    color: "#ff4d4f",
  };

  const inputErrorStyle = {
    border: "1px solid #ff0000 !important",
    boxShadow:
      "inset 3px 3px 5px rgba(255, 77, 79, 0.35), inset -3px -3px 5px rgba(255, 77, 79, 0.15)",
  };

  return (
    <main className={styles.container} style={containerStyle}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title} style={titleStyle}>
          Vamos conectar
          <span className={styles.differential} style={differentialStyle}>
            ?
          </span>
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
          <div
            className={styles.containerEmail}
            style={emailPhoneStyle}
            onMouseEnter={() => setSocialHover(true)}
            onMouseLeave={() => setSocialHover(false)}
          >
            <div className={styles.containerTitleEmail}>
              <h3 className={styles.titleEmail} style={titleStyle}>
                Email
              </h3>
            </div>
            <div className={styles.email} style={emailWhatsAppStyle}>
              <Mail style={emailWhatsAppStyle} />
              <p style={emailWhatsAppStyle}>{contact.email}</p>
            </div>
          </div>

          {/* PHONE */}
          {contact.phone && (
            <div
              className={styles.containerPhone}
              style={emailPhoneStyle}
              onMouseEnter={() => setSocialHover(true)}
              onMouseLeave={() => setSocialHover(false)}
            >
              <div className={styles.containerTitleWhatsApp}>
                <h3 style={titleStyle}>WhatsApp</h3>
              </div>
              <div className={styles.whatsApp} style={emailWhatsAppStyle}>
                <Phone style={emailWhatsAppStyle} />
                <p style={emailWhatsAppStyle}>{contact.phone}</p>
              </div>
            </div>
          )}

          {/* SOCIAL */}
          {isMatch && (
            <div className={styles.socialMedia}>
              <h3 className={styles.titleSocial} style={titleSocialStyle}>
                Minhas Redes
              </h3>
              <div className={styles.containerSocial}>
                {github && (
                  <a
                    href={github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setSocialHover(true)}
                    onMouseLeave={() => setSocialHover(false)}
                  >
                    <GitHub
                      className={styles.social}
                      style={{
                        ...socialStyle,
                        ...(socialHover ? socialHoverStyle : {}),
                      }}
                    />
                  </a>
                )}
                {linkedin && (
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setSocialHover(true)}
                    onMouseLeave={() => setSocialHover(false)}
                  >
                    <Linkedin
                      className={styles.social}
                      style={{
                        ...socialStyle,
                        ...(socialHover ? socialHoverStyle : {}),
                      }}
                    />
                  </a>
                )}
                {instagram && (
                  <a
                    href={instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setSocialHover(true)}
                    onMouseLeave={() => setSocialHover(false)}
                  >
                    <Instagram
                      className={styles.social}
                      style={{
                        ...socialStyle,
                        ...(socialHover ? socialHoverStyle : {}),
                      }}
                    />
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
            ...cardContactStyle,
            opacity: animate ? 1 : 0,
            transform: animate ? "translateX(0)" : "translateX(120px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          {generalError && (
            <div className={styles.errorBox} style={errorBoxStyle}>
              {generalError}
            </div>
          )}

          <div className={styles.containerSubTitle}>
            <h2 className={styles.subTitle} style={subTitleStyle}>
              Escreva uma mensagem
            </h2>
          </div>

          <div className={styles.containerInputs}>
            {nameError && (
              <span className={styles.fieldError} style={fieldErrorStyle}>
                {nameError}
              </span>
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
              style={inputStyle}
            />

            {emailError && (
              <span className={styles.fieldError} style={fieldErrorStyle}>
                {emailError}
              </span>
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
              style={inputStyle}
            />

            {messageError && (
              <span className={styles.fieldError} style={fieldErrorStyle}>
                {messageError}
              </span>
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
              style={inputStyle}
            />

            <div className={styles.containerButton}>
              <button
                className={styles.button}
                onClick={handleSubmit}
                disabled={!isFormValid}
                onMouseEnter={() => setButtonHover(true)}
                onMouseLeave={() => setButtonHover(false)}
                style={{
                  ...buttonStyle,
                  background: buttonHover
                    ? buttonHoverBg
                    : buttonStyle.background,
                }}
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
