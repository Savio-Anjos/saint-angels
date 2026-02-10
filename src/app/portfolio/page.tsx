import styles from "./page.module.css";

import SideBar from "@/components/SideBar";
import Description from "@/components/Description";
import AboutMe from "@/components/AboutMe";
import MySkills from "@/components/MySkills";

import { Training } from "@/components/Training";
import { PortfolioSlider } from "@/components/PortfolioSlider";

import ContactPortfolio from "@/components/ContactPortfolio";
import FooterPortfolio from "@/components/FooterPortfolio";
import ExperiencesSection from "@/components/ExperiencesSection";
import { CertifiedSection } from "@/components/CertifiedSection";

export default function Portfolio() {
  return (
    <main className={styles.container}>
      <SideBar>
        <section id="description">
          <Description />
        </section>

        <section id="aboutme">
          <AboutMe />
        </section>

        <section id="myskills">
          <MySkills />
        </section>

        <section id="experiences">
          <ExperiencesSection />
        </section>

        <section id="portfolio">
          <PortfolioSlider />
        </section>

        <section id="training">
          <Training />
        </section>

        <section id="certified">
          <CertifiedSection />
        </section>

        <section id="contact">
          <ContactPortfolio />
        </section>

        <FooterPortfolio />
      </SideBar>
    </main>
  );
}
