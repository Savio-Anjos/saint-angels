"use client";

import styles from "./styles.module.css";
import { ServiceCard } from "../ServiceCard";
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
            title="Aplicações Web"
            description="Aplicações web modernas e escaláveis. Experiência do usuário excepcional em todos os dispositivos."
            items={[
              "Interface Moderna",
              "Performance Otimizada",
              "Alta Conversão",
              "Cross-platform",
            ]}
            direction="left"
          />

          <ServiceCard
            icon={Smartphone}
            title="Landing Pages"
            description="Páginas otimizadas para conversão que transformam visitantes em clientes."
            items={[
              "Design Responsivo",
              "SEO Otimizado",
              "Alta Conversão",
              "Carregamento Rápido",
            ]}
            direction="right"
          />

          <ServiceCard
            icon={Settings}
            title="Atualização Técnica"
            description="Soluções sempre atualizadas com as últimas tendências tecnológicas."
            items={[
              "Tecnologia Moderna",
              "Código Limpo",
              "Alta Performance",
              "Manutenção Contínua",
            ]}
            direction="left"
          />

          <ServiceCard
            icon={AlertOctagon}
            title="Correções de Bugs"
            description="Correções rápidas e precisas para erros em produção."
            items={[
              "Diagnóstico Rápido",
              "Correção Segura",
              "Alta Estabilidade",
              "Suporte Contínuo",
            ]}
            direction="right"
          />
        </section>
      </div>
    </main>
  );
}
