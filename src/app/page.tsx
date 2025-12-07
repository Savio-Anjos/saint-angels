import { Hero } from "@/components/Hero";
import styles from "./page.module.css";

import { WhoAre } from "@/components/WhoAre";
import { OurProjects } from "@/components/OurProjects";
import { Footer } from "@/components/Footer";

import { OurServices } from "@/components/OurServices";
import Because from "@/components/Because";

import { Collaborators } from "@/components/Collaborators";
import { Contact } from "@/components/Contact";

import { Technologies } from "@/components/Technologies";

export default function Home() {
  return (
    <main className={styles.container}>
      <Hero />
      <section id="sobre">
        <WhoAre />
      </section>
      <section id="servicos">
        <OurServices />
      </section>
      <section id="projetos">
        <OurProjects />
      </section>
      <section id="tecnologias">
        <Technologies />
      </section>
      <Because />
      <section id="contato">
        <Contact />
      </section>
      <section id="colaboradores">
        <Collaborators />
      </section>
      <Footer />
    </main>
  );
}
