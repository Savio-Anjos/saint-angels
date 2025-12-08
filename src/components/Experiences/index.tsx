import styles from "./styles.module.css";

export default function Experiences() {
  return (
    <main className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>Experiências</h1>
      </div>

      <section className={styles.component}>
        <section className={styles.content}>
          <section className={styles.containerList}>
            <div className={styles.list}>
              <div className={styles.differentialTitle}>
                <div className={styles.circle}> </div>
                <h2 className={styles.subTitle}> Desenvolvedor Full-Stack</h2>
              </div>
              <div className={styles.containerLocalJob}>
                <h3 className={styles.localJob}>Freelance</h3>
              </div>
              <div className={styles.containerWorkDate}>
                <p className={styles.workDate}>
                  jan de 2023 - ago de 2023 (8 meses)
                </p>
              </div>
              <div className={styles.containerDescription}>
                <p className={styles.description}>
                  Durante este período, atuei no desenvolvimento de projetos
                  profissionais, colaborando tanto individualmente quanto em
                  equipe.
                </p>
              </div>
            </div>

            <div className={styles.list}>
              <div className={styles.differentialTitle}>
                <div className={styles.circle}> </div>
                <h2 className={styles.subTitle}> Desenvolvedor Front-End</h2>
              </div>
              <div className={styles.containerLocalJob}>
                <h3 className={styles.localJob}>H1 Software house </h3>
              </div>
              <div className={styles.containerWorkDate}>
                <p className={styles.workDate}>
                  ago de 2023 - dez de 2023 (5 meses)
                </p>
              </div>
              <div className={styles.containerDescription}>
                <p className={styles.description}>
                  Minha abordagem é centrada na construção de soluções que
                  combinam estética e performance com padrões elevados de
                  qualidade. Minha experiência inclui:
                </p>
              </div>
            </div>

            <div className={styles.list}>
              <div className={styles.differentialTitle}>
                <div className={styles.circle}> </div>
                <h2 className={styles.subTitle}> Desenvolvedor Full-Stack</h2>
              </div>
              <div className={styles.containerLocalJob}>
                <h3 className={styles.localJob}>Elasticmind</h3>
              </div>
              <div className={styles.containerWorkDate}>
                <p className={styles.workDate}>
                  abr de 2024 - mar de 2025 (1 ano)
                </p>
              </div>
              <div className={styles.containerDescription}>
                <p className={styles.description}>
                  Minha abordagem é centrada na construção de soluções que
                  combinam estética e performance com padrões elevados de
                  qualidade. Minha experiência inclui:
                </p>
              </div>
            </div>

            <div className={styles.list}>
              <div className={styles.differentialTitle}>
                <div className={styles.circle}> </div>
                <h2 className={styles.subTitle}>
                  Desenvolvedor Full-stack Pleno
                </h2>
              </div>
              <div className={styles.containerLocalJob}>
                <h3 className={styles.localJob}>Saludii</h3>
              </div>
              <div className={styles.containerWorkDate}>
                <p className={styles.workDate}>
                  mar de 2025 - jun de 2025 (4 meses)
                </p>
              </div>
              <div className={styles.containerDescription}>
                <p className={styles.description}>
                  Tenho atuado como Desenvolvedor Full-stack em projetos
                  escaláveis utilizando o ecossistema RedwoodJS, com foco em
                  performance, segurança e boa experiência do usuário.
                </p>
              </div>
            </div>
          </section>

          <section className={styles.containerCardTechnologies}>
            <div className={styles.cardTechnologies}>
              <div className={styles.containerTitleCard}>
                <h2 className={styles.titleCard}>Full-stack</h2>
              </div>

              <div className={styles.containerTechnologies}>
                <div className={styles.technologies}>
                  <h3>ReactJS</h3>
                </div>

                <div className={styles.technologies}>
                  <h3>NodeJS</h3>
                </div>

                <div className={styles.technologies}>
                  <h3>Typescript</h3>
                </div>
              </div>
            </div>

            <div className={styles.cardTechnologies}>
              <div className={styles.containerTitleCard}>
                <h2 className={styles.titleCard}>Front-End</h2>
              </div>

              <div className={styles.containerTechnologies}>
                <div className={styles.technologies}>
                  <h3>Angular</h3>
                </div>

                <div className={styles.technologies}>
                  <h3>ReactJS</h3>
                </div>

                <div className={styles.technologies}>
                  <h3>Typescript</h3>
                </div>
              </div>
            </div>

            <div className={styles.cardTechnologies}>
              <div className={styles.containerTitleCard}>
                <h2 className={styles.titleCard}>Full-stack</h2>
              </div>

              <div className={styles.containerTechnologies}>
                <div className={styles.technologies}>
                  <h3>Angular</h3>
                </div>

                <div className={styles.technologies}>
                  <h3>ReactJS</h3>
                </div>

                <div className={styles.technologies}>
                  <h3>Typescript</h3>
                </div>
              </div>
            </div>

            <div className={styles.cardTechnologies}>
              <div className={styles.containerTitleCard}>
                <h2 className={styles.titleCard}>Full-stack Pleno</h2>
              </div>

              <div className={styles.containerTechnologies}>
                <div className={styles.technologies}>
                  <h3>Angular</h3>
                </div>

                <div className={styles.technologies}>
                  <h3>ReactJS</h3>
                </div>

                <div className={styles.technologies}>
                  <h3>Typescript</h3>
                </div>
              </div>
            </div>
          </section>
        </section>
      </section>
    </main>
  );
}
