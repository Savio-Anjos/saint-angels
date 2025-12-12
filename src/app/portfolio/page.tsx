import styles from "./page.module.css";

import SideBar from "@/components/SideBar";

import Description from "@/components/Description";
import AboutMe from "@/components/AboutMe";
import MySkills from "@/components/MySkills";
import Experiences from "@/components/Experiences";

import { Training } from "@/components/Training";
import { PortfolioSlider } from "@/components/PortfolioSlider";
import { CertifiedSliders } from "@/components/CertifiedSliders";
import ContactPortfolio from "@/components/ContactPortfolio";
import FooterPortfolio from "@/components/FooterPortfolio";

export default function Portfolio() {
  return (
    <main className={styles.container}>
      <SideBar>
        <div id="description">
          <Description />
        </div>

        <div id="aboutme">
          <AboutMe />
        </div>

        <div id="myskills">
          <MySkills />
        </div>

        <div id="experiences">
          <Experiences />
        </div>

        <div id="portfolio">
          <PortfolioSlider />
        </div>

        <div id="training">
          <Training />
        </div>

        <div id="certified">
          <CertifiedSliders />
        </div>

        <div id="contact">
          <ContactPortfolio />
        </div>

        <FooterPortfolio />
      </SideBar>
    </main>
  );
}
