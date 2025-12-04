import styles from "./styles.module.css";
import Image from "next/image";
import { AlertOctagon, Smartphone, Settings, Airplay } from "react-feather";
import bar from "@/../public/bar.svg";

export function OurServices() {
  return (
    <main className={styles.container}>
      <div className={styles.component}>
        <div className={styles.containerTitle}>
          <h1 className={styles.title}>Nossos Serviços</h1>
        </div>

        <section className={styles.content}>
          <div className={styles.card}>
            <div className={styles.containerBar}>
              <Image
                className={styles.bar}
                src={bar}
                alt="image-logo"
                priority
              />
            </div>

            <div className={styles.mainContent}>
              <Airplay className={styles.airplay} />
              <div className={styles.subTitle}>
                <h2>Aplicações web</h2>
              </div>

              <div className={styles.textContainer}>
                <p className={`${styles.text} ${styles.emphasis}`}>
                  Aplicações web modernas e escaláveis. Experiência do usuário
                  excepcional em todos os dispositivos.
                </p>
              </div>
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

          <div className={styles.card}>
            <div className={styles.containerBar}>
              <Image
                className={styles.bar}
                src={bar}
                alt="image-logo"
                priority
              />
            </div>

            <Smartphone className={styles.smartphone} />
            <div className={styles.subTitle}>
              <h2>Landing pages</h2>
            </div>

            <div className={styles.textContainer}>
              <p className={`${styles.text} ${styles.emphasis}`}>
                Páginas otimizadas para conversão que transformam visitantes em
                clientes. Design responsivo e carregamento ultrarrápido.
              </p>
            </div>

            <div className={styles.ability}>
              <div className={styles.itens}>
                <div className={styles.point}></div>
                <p>Design Responsivo</p>
              </div>

              <div className={styles.itens}>
                <div className={styles.point}></div>
                <p>SEO Otimizado</p>
              </div>

              <div className={styles.itens}>
                <div className={styles.point}></div>
                <p>Alta Conversão</p>
              </div>

              <div className={styles.itens}>
                <div className={styles.point}></div>
                <p>Carregamento Rápido</p>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.containerBar}>
              <Image
                className={styles.bar}
                src={bar}
                alt="image-logo"
                priority
              />
            </div>

            <Settings className={styles.settings} />
            <div className={styles.subTitle}>
              <h2>Atualização técnica</h2>
            </div>

            <div className={styles.textContainer}>
              <p className={`${styles.text} ${styles.emphasis}`}>
                Sempre atualizadas com as últimas tendências tecnológicas,
                garantindo soluções modernas, eficientes e competitivas.
              </p>
            </div>

            <div className={styles.ability}>
              <div className={styles.itens}>
                <div className={styles.point}></div>
                <p>Design Responsivo</p>
              </div>

              <div className={styles.itens}>
                <div className={styles.point}></div>
                <p>SEO Otimizado</p>
              </div>

              <div className={styles.itens}>
                <div className={styles.point}></div>
                <p>Alta Conversão</p>
              </div>

              <div className={styles.itens}>
                <div className={styles.point}></div>
                <p>Carregamento Rápido</p>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.containerBar}>
              <Image
                className={styles.bar}
                src={bar}
                alt="image-logo"
                priority
              />
            </div>

            <AlertOctagon className={styles.alertOctagon} />
            <div className={styles.subTitle}>
              <h2>Correções de bugs</h2>
            </div>

            <div className={styles.textContainer}>
              <p className={`${styles.text} ${styles.emphasis}`}>
                Soluções rápidas e precisas para erros em produção, garantindo
                estabilidade e segurança em todos os projetos.
              </p>
            </div>

            <div className={styles.ability}>
              <div className={styles.itens}>
                <div className={styles.point}></div>
                <p>Design Responsivo</p>
              </div>

              <div className={styles.itens}>
                <div className={styles.point}></div>
                <p>SEO Otimizado</p>
              </div>

              <div className={styles.itens}>
                <div className={styles.point}></div>
                <p>Alta Conversão</p>
              </div>

              <div className={styles.itens}>
                <div className={styles.point}></div>
                <p>Carregamento Rápido</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
