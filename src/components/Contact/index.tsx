"use client";

import { useState, useEffect } from "react";
import styles from "./styles.module.css";
import Image from "next/image";
import globo from "@/../public/globo.svg";
import { useScreenWidth } from "@/Hook/hook";

export function Contact() {
  const { ref, isVisible } = useScreenWidth(0);

  const [showGlobo, setShowGlobo] = useState(false);

  useEffect(() => {
    const checkWidth = () => {
      setShowGlobo(window.innerWidth >= 1450);
    };

    checkWidth();
    window.addEventListener("resize", checkWidth);

    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  const [email, setEmail] = useState("");
  const [fone, setFone] = useState("");
  const [message, setMessage] = useState("");

  const [emailError, setEmailError] = useState("");
  const [foneError, setFoneError] = useState("");
  const [messageError, setMessageError] = useState("");
  const [generalError, setGeneralError] = useState("");

  const isFormValid =
    email.trim() !== "" &&
    /\S+@\S+\.\S+/.test(email) &&
    fone.length === 11 &&
    message.trim() !== "" &&
    !emailError &&
    !foneError &&
    !messageError;

  const validateEmail = (value: string) => {
    if (!value) {
      setEmailError("O email é obrigatório.");
    } else if (!/\S+@\S+\.\S+/.test(value)) {
      setEmailError("Digite um email válido.");
    } else {
      setEmailError("");
    }
  };

  const validateFone = (value: string) => {
    if (!value) {
      setFoneError("O telefone é obrigatório.");
    } else if (value.length !== 11) {
      setFoneError("Digite um telefone válido com DDD (11 dígitos).");
    } else {
      setFoneError("");
    }
  };

  const validateMessage = (value: string) => {
    if (!value.trim()) {
      setMessageError("A mensagem não pode ficar vazia.");
    } else {
      setMessageError("");
    }
  };

  const handleSubmit = () => {
    validateEmail(email);
    validateFone(fone);
    validateMessage(message);

    if (!isFormValid) {
      setGeneralError("Preencha todos os campos corretamente para enviar.");
      return;
    }

    console.log("Formulário enviado:", { email, fone, message });

    setEmail("");
    setFone("");
    setMessage("");
    setGeneralError("");
  };

  return (
    <div
      ref={ref}
      className={`reveal from-right ${isVisible ? "show" : ""} ${
        styles.container
      }`}
    >
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>Fale conosco</h1>
      </div>

      <div className={styles.content}>
        {showGlobo && (
          <section className={styles.globo}>
            <Image
              className={styles.imageGlobo}
              src={globo}
              alt="globo"
              priority
              fill
              unoptimized
              style={{ objectFit: "cover" }}
            />
          </section>
        )}

        <section className={styles.contactContainer}>
          {generalError && (
            <div className={styles.errorBox}>
              <p>{generalError}</p>
            </div>
          )}

          <div className={styles.contact}>
            {emailError && (
              <span className={styles.fieldError}>{emailError}</span>
            )}
            <input
              type="email"
              placeholder="Email"
              className={`${styles.email} ${
                emailError ? styles.inputError : ""
              }`}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                validateEmail(e.target.value);
              }}
            />

            {foneError && (
              <span className={styles.fieldError}>{foneError}</span>
            )}
            <input
              type="text"
              placeholder="Fone"
              className={`${styles.fone} ${foneError ? styles.inputError : ""}`}
              value={fone}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "").slice(0, 11);
                setFone(digits);
                validateFone(digits);
              }}
              maxLength={11}
            />

            {messageError && (
              <span className={styles.fieldError}>{messageError}</span>
            )}
            <input
              type="text"
              placeholder="Mensagem"
              className={`${styles.text} ${
                messageError ? styles.inputError : ""
              }`}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                validateMessage(e.target.value);
              }}
            />
          </div>

          <div className={styles.containerButton}>
            <button
              className={styles.button}
              onClick={handleSubmit}
              disabled={!isFormValid}
            >
              Enviar
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
