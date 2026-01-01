import { PortfolioProfile } from "./types";

export const monicaAnjosPortfolio: PortfolioProfile = {
  slug: "monica-anjos",

  personal: {
    name: "Mônica Anjos",
    image: "/portfolios/ProfileImages/monica-anjos.jpeg",
    profession: "UI/UX Designer",
    experienceYears: "2+ anos de experiência",
  },

  socialLinks: [
    {
      type: "instagram",
      url: "https://www.instagram.com/monicaanjos.dev/",
    },
    {
      type: "linkedin",
      url: "https://www.linkedin.com/in/monica-anjoss/",
    },
    {
      type: "github",
      url: "https://github.com/monica-anjos",
    },
  ],

  hero: {
    name: "Mônica Anjos",
    role: "UI/UX Designer",
    description:
      "Olá, sou Mônica, Designer UI/UX focada em criar experiências digitais intuitivas, acessíveis e visualmente impactantes. Acredito que design vai além da estética — ele resolve problemas reais, ",
    highlight: "transformando ideias em experiências memoráveis.",
    actions: [
      { label: "Ver Projetos", action: "projects" },
      { label: "Baixar Portfólio", action: "download-cv" },
    ],
  },

  about: {
    highlights: [
      { text: "UI/UX Designer" },
      { text: "2+ anos de experiência" },
      { text: "Especialista em Design Systems" },
      { text: "Experiência centrada no usuário" },
    ],
    technologies: [
      {
        name: "Figma",
        category: "core",
        background: "#BC6FE330",
        color: "#BC6FE3",
        borderColor: "#BC6FE3",
      },
      {
        name: "UX Research",
        category: "core",
        background: "#6F93E330",
        color: "#6F93E3",
        borderColor: "#6F93E3",
      },
      {
        name: "Design System",
        category: "core",
        background: "#BCB2DF30",
        color: "#BCB2DF",
        borderColor: "#BCB2DF",
      },
    ],
  },

  skills: [
    {
      name: "Figma",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
    },

    {
      name: "Canva",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg",
    },
    {
      name: "HTML",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
    },
    {
      name: "CSS3",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
    },
  ],

  experiences: [
    {
      role: "UI/UX Designer",
      company: "Freelance",
      period: "jan de 2022 - atual",
      description:
        "Atuação em projetos digitais focados em experiência do usuário, interfaces modernas e acessibilidade.",
      stackType: "Design",
      technologies: ["Figma", "UX Research", "Design System"],
    },
    {
      role: "UI/UX Designer",
      company: "SaintAngels",
      period: "mar de 2021 - dez de 2021 (10 meses)",
      description:
        "Criação de interfaces, protótipos interativos e colaboração com times de desenvolvimento.",
      stackType: "Design",
      technologies: ["Figma", "UI Design", "Prototipação"],
    },
  ],

  projects: [
    {
      id: "composisound",
      title: "ComposiSound",
      description:
        "Projeto visual focado em experiência imersiva, identidade visual moderna e navegação intuitiva para um site musical.",
      banner: "/portfolios/ProjectBanners/banner-composisound.png",
      technologies: ["Figma", "UX Design", "UI Design"],
      link: "https://composisound.com",
      circleColor: "#966fe3",
    },
  ],

  certificates: [
    {
      id: "figma-design",
      platform: "Udemy",
      title: "Figma Design de interfaces do zero ao profissional",
      workload: "14.5h",
      image: "/portfolios/Certificates/MonicaAnjos/figma-design.jpg",
      credentialUrl:
        "https://www.udemy.com/certificate/UC-e58e3d1a-3a69-4a03-b605-cf8b56499805/",
    },
    {
      id: "ui-ux-design-para-iniciantes",
      platform: "Origamid",
      title: "UI Design para iniciantes",
      workload: "34h",
      image: "/portfolios/Certificates/MonicaAnjos/ui-design-iniciante.png",
      credentialUrl: "",
    },
  ],
  contact: {
    email: "monicaanjossantos4@gmail.com",
    phone: "73 9861-7529",
  },
  themeColors: {
    color1: "#966fe3",
    color2: "#4D4274",
    color3: "#10002B",
    color4: "#7842E2",
    color5: "#BCB2DF",
    color6: "#6F93E3",
    color7: "#CFD0D0",
    color8: "#F6F6F6",
    color9: "#98A3A9",
    color10: "#362062",
    color11: "#885CDF",
    color12: "#361E66",
    color13: "#130332",
    color14: "#7844DF",
    color15: "#080416",
    color16: "#0B011C",
  },
};
