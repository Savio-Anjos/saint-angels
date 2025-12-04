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
import { WorkWithUs } from "@/components/WorkWithUs";

export default function Home() {
  return (
    <main className={styles.container}>
      <Hero />
      <WhoAre />
      <OurServices />
      <OurProjects />

      <Because />
      <Technologies />

      <Collaborators />
      <Contact />

      <WorkWithUs />
      <Footer />
    </main>
  );
}
