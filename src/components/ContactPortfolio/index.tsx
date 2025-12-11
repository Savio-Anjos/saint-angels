"use client";

import styles from "./styles.module.css";

import { Mail, Phone, Instagram, Linkedin, GitHub } from "react-feather";

export default function ContactPortfolio() {
  return (
    <main className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>
          Vamos conectar<span className={styles.differential}>?</span>
        </h1>
      </div>
      <section className={styles.content}>
        <div className={styles.optioncontact}>
          <div className={styles.containerEmail}>
            <div className={styles.containerTitleEmail}>
              <h3 className={styles.titleEmail}>Email</h3>
            </div>

            <div className={styles.email}>
              <Mail /> <p>savioanjos2020@gmail.com</p>
            </div>
          </div>

          <div className={styles.containerPhone}>
            <div className={styles.containerWhatsApp}>
              <div className={styles.containerTitleWhatsApp}>
                <h3>WhatsApp</h3>
              </div>

              <div className={styles.whatsApp}>
                <Phone /> <p> 99999999999999</p>
              </div>
            </div>
          </div>

          <div className={styles.socialMedia}>
            <h3 className={styles.titleSocial}>Minhas Redes</h3>
            <div className={styles.containerSocial}>
              <GitHub className={styles.social} />
              <Linkedin className={styles.social} />
              <Instagram className={styles.social} />
            </div>
          </div>
        </div>

        <div className={styles.cardContact}>
          <div className={styles.containerSubTitle}>
            <h2 className={styles.subTitle}>Escreva uma mensagem</h2>
          </div>

          <div className={styles.containerInputs}>
            <div className={styles.containerName}>
              <label htmlFor="Name" className={styles.labelName}>
                Nome
              </label>
              <input
                type="text"
                className={styles.inputName}
                placeholder="Digite seu nome completo"
              />
            </div>

            <div className={styles.containerInputEmail}>
              <label htmlFor="email" className={styles.labelEmail}>
                E-mail
              </label>
              <input
                type="email"
                name="#"
                id="#"
                className={styles.inputEmail}
                placeholder="Seu E-mail"
              />
            </div>

            <div className={styles.containerMessage}>
              <label htmlFor="message" className={styles.labelMessage}>
                Mensagem
              </label>
              <textarea
                className={styles.inputMessage}
                placeholder="Escreva sua mensagem aqui..."
              ></textarea>
            </div>

            <div className={styles.containerButton}>
              <button className={styles.button}>Enviar Mensagem</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
