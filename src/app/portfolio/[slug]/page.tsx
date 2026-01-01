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
import { getPortfolioOrThrow } from "../../../../utils/getPortfolioOrThrow";

interface PortfolioPageProps {
  params: {
    slug: string;
  };
}

export default function PortfolioPage({ params }: PortfolioPageProps) {
  const portfolio = getPortfolioOrThrow(params.slug);

  return (
    <main className={styles.container}>
      <SideBar portfolio={portfolio} themeColors={portfolio.themeColors}>
        <section id="description">
          <Description
            data={portfolio.hero}
            social={portfolio.socialLinks}
            themeColors={portfolio.themeColors}
          />
        </section>

        <AboutMe
          personal={portfolio.personal}
          highlights={portfolio.about.highlights}
          technologies={portfolio.about.technologies}
          themeColors={portfolio.themeColors}
        />

        <section id="myskills">
          <MySkills
            skills={portfolio.skills}
            themeColors={portfolio.themeColors}
          />
        </section>

        <section id="experiences">
          <ExperiencesSection
            experiences={portfolio.experiences}
            themeColors={portfolio.themeColors}
          />
        </section>

        <section id="portfolio">
          <PortfolioSlider
            projects={portfolio.projects}
            themeColors={portfolio.themeColors}
          />
        </section>

        {portfolio.training?.length && (
          <section id="training">
            <Training
              training={portfolio.training}
              themeColors={portfolio.themeColors}
            />
          </section>
        )}

        <section id="certified">
          <CertifiedSection
            certificates={portfolio.certificates}
            themeColors={portfolio.themeColors}
          />
        </section>

        <section id="contact">
          <ContactPortfolio
            contact={portfolio.contact}
            socialLinks={portfolio.socialLinks}
            themeColors={portfolio.themeColors}
          />
        </section>

        <FooterPortfolio
          name={portfolio.personal.name}
          socialLinks={portfolio.socialLinks}
          themeColors={portfolio.themeColors}
        />
      </SideBar>
    </main>
  );
}
