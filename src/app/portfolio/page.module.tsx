import styles from ".page.module.css";

import {
  Instagram,
  Linkedin,
  GitHub,
  Home,
  User,
  FileText,
  Map,
  BookOpen,
  CheckSquare,
} from "react-feather";

export default function Portfolio() {
  return (
    <main className={styles.container}>
      <section className={styles.content}>
        <section className={styles.component}>
          <div></div>

          <h2>Sávio Anjos</h2>
          <div>
            <Instagram />
            <Linkedin />
            <GitHub />
          </div>

          <div>
            <Home />
            <p>sobre mim</p>
          </div>

          <div>
            <p>Skills</p>
          </div>

          <div>
            <FileText />
            Experiências
          </div>

          <div>
            <Map />
            <p>Projetos realizados</p>
          </div>

          <div>
            <BookOpen />
            Formações
          </div>

          <div>
            <CheckSquare />
            Certificados
          </div>

          <div>
            <User />
            <p>Contato</p>
          </div>
        </section>
      </section>
    </main>
  );
}
