import { OptionStack } from "@/components/OptionStack";
import styles from "./page.module.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const stacksData = [
  {
    id: "design",
    title: "Design",
    description:
      "Transformamos ideias em experiências digitais inesquecíveis por meio de UI/UX Design completo. Criamos interfaces intuitivas, 100% acessíveis (WCAG), visualmente impactantes e centradas no usuário. Dominamos Figma, design systems, prototipagem interativa, pesquisa de usuário, testes de usabilidade e motion design, entregando produtos que não apenas encantam visualmente, mas são naturalmente fáceis e prazerosos de usar.",
    headerClass: styles.containerDesign,
    textClass: styles.design,
    descriptionBg: "var(--color-purple-400)",
  },
  {
    id: "frontend",
    title: "Front - end",
    description:
      "Construímos interfaces modernas, ultrarrápidas e totalmente responsivas com as tecnologias mais avançadas do mercado. Dominamos React.js, Next.js (App Router, SSR, Server Actions), TypeScript, Tailwind CSS, Framer Motion, Zustand e Redux. Cuidamos de cada detalhe: acessibilidade total, SEO otimizado, performance impecável (Core Web Vitals), animações fluídas e código limpo, escalável e bem documentado.",
    headerClass: styles.containerFront,
    textClass: styles.front,
    descriptionBg: "var(--color-green-400)",
  },
  {
    id: "backend",
    title: "Back - end",
    description:
      "Desenvolvemos o cérebro por trás das aplicações: APIs robustas, seguras e prontas para escala. Trabalhamos com Node.js, NestJS, TypeScript, Prisma, PostgreSQL, MongoDB, Redis e serviços de nuvem (AWS, Vercel, Supabase, Railway). Implementamos autenticação e autorização avançadas (JWT, OAuth, NextAuth), filas, webhooks, cache, testes automatizados e arquiteturas limpas (Clean Architecture e DDD), garantindo sistemas confiáveis, de alta performance e preparados para crescer junto com o seu negócio.",
    headerClass: styles.containerBack,
    textClass: styles.back,
    descriptionBg: "var(--color-green-300)",
  },
];

export default function WorkWithUs() {
  return (
    <>
      <main className={styles.containerHeader}>
        <Header />

        <main className={styles.container} id="workwithus">
          <section className={styles.content}>
            <section className={styles.cardOption}>
              <div className={styles.containerTitleOpition}>
                <h1 className={styles.titleOpition}>Nossas Stacks</h1>
              </div>

              <OptionStack stacks={stacksData} />
            </section>

            <section className={styles.cardList}>
              <div className={styles.containerTitleList}>
                <h1 className={styles.titleList}>Trabalhe conosco</h1>
              </div>

              <div className={styles.containerList}>
                <input type="text" className={styles.list} placeholder="Nome" />
                <input
                  type="email"
                  className={styles.list}
                  placeholder="Email"
                />
                <input
                  type="text"
                  className={styles.list}
                  placeholder="Cargo desejado"
                />
                <input
                  type="text"
                  className={styles.list}
                  placeholder="Linkedin"
                />
                <input
                  type="url"
                  className={styles.list}
                  placeholder="Link do portfólio/Github"
                />
                <div className={styles.fakeFileInput}>
                  <span id="fileText">Currículo</span>
                  <input
                    type="file"
                    className={styles.realFileInput}
                    id="curriculo"
                    accept=".pdf,.doc,.docx"
                  />
                </div>

                <input
                  type="text"
                  className={`${styles.list} ${styles.inputText}`}
                  placeholder="Resumo das qualificações"
                />
              </div>

              <button className={styles.button}>Enviar</button>
            </section>
          </section>
        </main>
      </main>

      <Footer />
    </>
  );
}
