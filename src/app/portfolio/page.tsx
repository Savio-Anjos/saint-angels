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
        <Description />
        <AboutMe />
        <MySkills />
        <Experiences />
        <PortfolioSlider />
        <Training />
        <CertifiedSliders />
        <ContactPortfolio />

        <FooterPortfolio />
      </SideBar>
    </main>
  );
}
