"use client";

import { useState } from "react";
import styles from "./styles.module.css";
import Image from "next/image";
import globo from "@/../public/globo.svg";
import { useScreenWidth } from "@/Hook/hook";

export function Contact() {
  const { ref, isVisible } = useScreenWidth(0);
  const showGlobo = useScreenWidth(1100);

  const [email, setEmail] = useState("");
  const [fone, setFone] = useState("");
  const [message, setMessage] = useState("");

  const [generalError, setGeneralError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [foneError, setFoneError] = useState("");
  const [messageError, setMessageError] = useState("");

  const handleSubmit = () => {
    let hasError = false;

    setGeneralError("");
    setEmailError("");
    setFoneError("");
    setMessageError("");

    const allEmpty = !email && !fone && !message;

    if (allEmpty) {
      setGeneralError("Preencha todos os campos restantes.");
      return;
    }

    if (!email) {
      setEmailError("O email é obrigatório.");
      hasError = true;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Digite um email válido.");
      hasError = true;
    }

    if (!fone) {
      setFoneError("O telefone é obrigatório.");
      hasError = true;
    } else if (fone.length !== 11) {
      setFoneError("Digite um telefone válido com DDD (ex: 11987654321).");
      hasError = true;
    }

    if (!message) {
      setMessageError("A mensagem não pode ficar vazia.");
      hasError = true;
    }

    if (hasError) return;

    console.log("Formulário enviado:", { email, fone, message });

    setEmail("");
    setFone("");
    setMessage("");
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
              className={styles.email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {foneError && (
              <span className={styles.fieldError}>{foneError}</span>
            )}
            <input
              type="text"
              placeholder="Fone"
              className={styles.fone}
              value={fone}
              onChange={(e) => setFone(e.target.value.replace(/\D/g, ""))}
              maxLength={11}
            />

            {messageError && (
              <span className={styles.fieldError}>{messageError}</span>
            )}
            <input
              type="text"
              placeholder="Mensagem"
              className={styles.text}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <div className={styles.containerButton}>
            <button className={styles.button} onClick={handleSubmit}>
              Enviar
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
