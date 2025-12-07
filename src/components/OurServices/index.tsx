import { ServiceCard } from "../ServiceCard";
import styles from "./styles.module.css";
import { Airplay, Smartphone, Settings, AlertOctagon } from "react-feather";

export function OurServices() {
  return (
    <main className={styles.container}>
      <div className={styles.component}>
        <div className={styles.containerTitle}>
          <h1 className={styles.title}>Nossos Serviços</h1>
        </div>

        <section className={styles.content}>
          <ServiceCard
            icon={Airplay}
            title="Aplicações web"
            description="Aplicações web modernas e escaláveis. Experiência do usuário excepcional em todos os dispositivos."
            items={[
              "Interface Moderna",
              "Performance Otimizada",
              "Alta Conversão",
              "Cross-platform",
            ]}
          />

          <ServiceCard
            icon={Smartphone}
            title="Landing pages"
            description="Páginas otimizadas para conversão que transformam visitantes em clientes. Design responsivo e carregamento ultrarrápido."
            items={[
              "Design Responsivo",
              "SEO Otimizado",
              "Alta Conversão",
              "Carregamento Rápido",
            ]}
          />

          <ServiceCard
            icon={Settings}
            title="Atualização técnica"
            description="Sempre atualizadas com as últimas tendências tecnológicas, garantindo soluções modernas, eficientes e competitivas."
            items={[
              "Design Responsivo",
              "SEO Otimizado",
              "Alta Conversão",
              "Carregamento Rápido",
            ]}
          />

          <ServiceCard
            icon={AlertOctagon}
            title="Correções de bugs"
            description="Soluções rápidas e precisas para erros em produção, garantindo estabilidade e segurança em todos os projetos."
            items={[
              "Design Responsivo",
              "SEO Otimizado",
              "Alta Conversão",
              "Carregamento Rápido",
            ]}
          />
        </section>
      </div>
    </main>
  );
}
