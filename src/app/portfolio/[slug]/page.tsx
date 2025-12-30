import { notFound } from "next/navigation";
import styles from "./page.module.css";

import SideBar from "@/components/SideBar";
import Description from "@/components/Description";
import AboutMe from "@/components/AboutMe";
import MySkills from "@/components/MySkills";
import ExperiencesSection from "@/components/ExperiencesSection";
import { PortfolioSlider } from "@/components/PortfolioSlider";
import { Training } from "@/components/Training";
import { CertifiedSection } from "@/components/CertifiedSection";
import ContactPortfolio from "@/components/ContactPortfolio";
import FooterPortfolio from "@/components/FooterPortfolio";
import { PortfolioProfile } from "@/data/portfolios/types";
import { portfolios } from "@/data/portfolios/portfolios";

interface PortfolioPageProps {
  params: {
    slug: string;
  };
}

export default function PortfolioPage({ params }: PortfolioPageProps) {
  const portfolio: PortfolioProfile | undefined = portfolios.find(
    (portfolio: PortfolioProfile) => portfolio.slug === params.slug
  );

  if (!portfolio) {
    notFound();
  }

  return (
    <main className={styles.container}>
      <SideBar>
        <section id="description">
          <Description data={portfolio.hero} social={portfolio.socialLinks} />
        </section>

        <AboutMe
          personal={portfolio.personal}
          highlights={portfolio.about.highlights}
          technologies={portfolio.about.technologies}
        />

        <section id="myskills">
          <MySkills skills={portfolio.skills} />
        </section>

        <section id="experiences">
          <ExperiencesSection experiences={portfolio.experiences} />
        </section>

        <section id="portfolio">
          <PortfolioSlider projects={portfolio.projects} />
        </section>

        <section id="training">
          <Training />
        </section>

        <section id="certified">
          <CertifiedSection certificates={portfolio.certificates} />
        </section>

        <section id="contact">
          <ContactPortfolio />
        </section>

        <FooterPortfolio />
      </SideBar>
    </main>
  );
}
