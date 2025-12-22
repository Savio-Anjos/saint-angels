import styles from "./styles.module.css";
import Image from "next/image";
import logoanhanguerra from "@/../public/logo-anhanguera.webp";

export function Training() {
  return (
    <main className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>Formações</h1>
      </div>

      <section className={styles.contentWrapper}>
        <section className={styles.content}>
          <section className={styles.components}>
            <div className={styles.cube}>
              <Image
                src={logoanhanguerra}
                alt="Logo"
                className={styles.image}
                priority
              />
            </div>

            <div>
              <div className={styles.containerSubTitle}>
                <h2 className={styles.subTitle}>Engenharia de Softwere</h2>
              </div>

              <div className={styles.containerFaculty}>
                <h3 className={styles.faculty}>Universidade Anhanguera</h3>
              </div>

              <div className={styles.containerStudying}>
                <h3 className={styles.studying}>Cursando - 3 Semestre</h3>
              </div>

              <div className={styles.containerDate}>
                <p className={styles.date}>2023 - 2025</p>
              </div>

              <div className={styles.containerCourse}>
                <div className={styles.course}>
                  <div className={styles.circle}></div>
                  <p className={styles.nameCourse}>
                    Desenvolvimento de Software
                  </p>
                </div>
                <div className={styles.course}>
                  <div className={styles.circle}></div>
                  <p className={styles.nameCourse}>
                    Desenvolvimento de Software
                  </p>
                </div>
                <div className={styles.course}>
                  <div className={styles.circle}></div>
                  <p className={styles.nameCourse}>
                    Desenvolvimento de Software
                  </p>
                </div>
              </div>
            </div>
          </section>
        </section>
      </section>
    </main>
  );
}
