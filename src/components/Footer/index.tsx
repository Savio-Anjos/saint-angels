import styles from "./styles.module.css";
import Image from "next/image";
import logoSaintAngels from "@/../public/logo-saintangels.svg";
import instagram from "@/../public/Instagram.svg";
import whatsApp from "@/../public/WhatsApp.svg";
import linkedin from "@/../public/LinkedIn.svg";

export function Footer() {
  return (
    <div className={styles.container}>
      <section className={styles.content}>
        <div className={styles.header}>
          <div className={styles.left}>
            <Image
              className={styles.logo}
              src={logoSaintAngels}
              alt="logo"
              priority
            />
            <p className={styles.email}>SaintAngelsCompany@gmail.com</p>
          </div>

          <div className={styles.right}>
            <Image
              className={styles.icon}
              src={instagram}
              alt="instagram"
              priority
            />
            <Image
              className={styles.icon}
              src={linkedin}
              alt="linkedin"
              priority
            />
            <Image
              className={styles.icon}
              src={whatsApp}
              alt="whatsapp"
              priority
            />
          </div>
        </div>

        <div className={styles.body}>
          <h1 className={styles.slogan}>
            SaintAngels - As asas que farão o seu negócio decolar.
          </h1>

          <div className={styles.menu}>
            <h2>Sobre</h2>
            <h2>Contato</h2>
            <h2>Projetos</h2>
            <h2>Tecnologias</h2>
          </div>
        </div>

        <div className={styles.footer}>
          <p>© 2024 Saint Angels. Todos os direitos reservados.</p>
        </div>
      </section>
    </div>
  );
}
