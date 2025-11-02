import { Hero } from "@/components/Hero";
import styles from "./page.module.css";

import { WhoAre } from "@/components/WhoAre";
import { OurProjects } from "@/components/OurProjects";
import { OurServices } from "@/components/OurServices";
import Because from "@/components/Because";
import { Technologies } from "@/components/Technologies";


export default function Home() {
  return (
    <main className={styles.container}>
      <Hero />
      <WhoAre />
      <OurServices />
      <OurProjects />
      <Because />
      <Technologies />

    </main>
  );
}
