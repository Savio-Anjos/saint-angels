import styles from "./styles.module.css";
import { AlertOctagon, Smartphone, Settings, Airplay } from "react-feather";

export function OurServices() {
  return (
    <main className={styles.container}>
      <section className={styles.content}>
        {/* CARD 1 */}
        <div className={styles.card}>
          <Airplay className={styles.airplay} />
          <div className={styles.subTitle}>
            <h2>Aplicações web</h2>
          </div>

          <div className={styles.textContainer}>
            <p className={styles.text}>
              Aplicações web modernas e escaláveis. Experiência do usuário
              excepcional em todos os dispositivos.
            </p>
          </div>

          <div className={styles.ability}>
            <div className={styles.itens}>
              <div className={styles.point}></div>
              <p>Interface Moderna</p>
            </div>

            <div className={styles.itens}>
              <div className={styles.point}></div>
              <p>Performance Otimizada</p>
            </div>

            <div className={styles.itens}>
              <div className={styles.point}></div>
              <p>Alta Conversão</p>
            </div>

            <div className={styles.itens}>
              <div className={styles.point}></div>
              <p>Cross-platform</p>
            </div>
          </div>
        </div>

        {/* CARD 2 */}
        <div className={styles.card}>
          <Smartphone className={styles.smartphone} />
          <div className={styles.subTitle}>
            <h2>Landing pages</h2>
          </div>

          <div className={styles.textContainer}>
            <p className={styles.text}>
              Páginas otimizadas para conversão que transformam visitantes em
              clientes. Design responsivo e carregamento ultrarrápido.
            </p>
          </div>

          <div className={styles.ability}>
            <p>Design Responsivo</p>
            <p>SEO Otimizado</p>
            <p>Alta Conversão</p>
            <p>Carregamento Rápido</p>
          </div>
        </div>

        {/* CARD 3 */}
        <div className={styles.card}>
          <Settings className={styles.settings} />
          <div className={styles.subTitle}>
            <h2>Atualização técnica</h2>
          </div>

          <div className={styles.textContainer}>
            <p className={styles.text}>
              Sempre atualizadas com as últimas tendências tecnológicas,
              garantindo soluções modernas, eficientes e competitivas.
            </p>
          </div>

          <div className={styles.ability}>
            <p>Design Responsivo</p>
            <p>SEO Otimizado</p>
            <p>Alta Conversão</p>
            <p>Carregamento Rápido</p>
          </div>
        </div>

        {/* CARD 4 */}
        <div className={styles.card}>
          <AlertOctagon className={styles.alertOctagon} />
          <div className={styles.subTitle}>
            <h2>Correções de bugs</h2>
          </div>

          <div className={styles.textContainer}>
            <p className={styles.text}>
              Soluções rápidas e precisas para erros em produção, garantindo
              estabilidade e segurança em todos os projetos.
            </p>
          </div>

          <div className={styles.ability}>
            <p>Design Responsivo</p>
            <p>SEO Otimizado</p>
            <p>Alta Conversão</p>
            <p>Carregamento Rápido</p>
          </div>
        </div>
      </section>
    </main>
  );
}
