import { PortfolioProfile } from "./types";

export const portfolios: PortfolioProfile[] = [
  {
    slug: "savio-anjos",

    personal: {
      name: "Sávio Anjos",
      image: "/images/savio-anjos.jpeg",
      profession: "Software Developer",
      experienceYears: "2+ anos de experiência",
    },

    socialLinks: [
      {
        type: "instagram",
        url: "https://www.instagram.com/savioanjos.dev/",
      },
      {
        type: "linkedin",
        url: "https://www.linkedin.com/in/savio-anjos/",
      },
      {
        type: "github",
        url: "https://github.com/Savio-Anjos",
      },
    ],

    hero: {
      name: "Sávio Anjos",
      role: "Desenvolvedor Full-Stack",
      description:
        "Olá, sou Sávio, Desenvolvedor Full Stack apaixonado por tecnologia e inovação. A programação é mais do que um trabalho para mim — é a forma como transformo ideias em realidade,",
      highlight: "escrevendo o futuro a cada linha.",
      actions: [
        { label: "Ver Projetos", action: "projects" },
        { label: "Baixar CV", action: "download-cv" },
      ],
    },

    about: {
      highlights: [
        { text: "Full-Stack Developer" },
        { text: "2+ anos de experiência" },
        { text: "Especialista em React & Node.js" },
        { text: "Arquiteturas Escaláveis" },
      ],
      technologies: [
        { name: "JavaScript", category: "core" },
        { name: "TypeScript", category: "core" },
        { name: "React", category: "core" },
        { name: "Node.js", category: "core" },
        { name: "Angular", category: "secondary" },
      ],
    },

    skills: [
      { name: "JavaScript", icon: "/icons/javascript.svg" },
      { name: "React", icon: "/icons/react.svg" },
      { name: "Node.js", icon: "/icons/node.svg" },
      { name: "TypeScript", icon: "/icons/typescript.svg" },
      { name: "Angular", icon: "/icons/angular.svg" },
    ],

    experiences: [
      {
        role: "Desenvolvedor Full-Stack",
        company: "Freelance",
        period: "jan de 2023 - ago de 2023 (8 meses)",
        description:
          "Durante este período, atuei no desenvolvimento de projetos profissionais, colaborando tanto individualmente quanto em equipe.",
        stackType: "Full-stack",
        technologies: ["ReactJS", "NodeJS", "TypeScript"],
      },
      {
        role: "Desenvolvedor Front-End",
        company: "H1 Software House",
        period: "ago de 2023 - dez de 2023 (5 meses)",
        description:
          "Construção de soluções focadas em performance, qualidade e experiência do usuário.",
        stackType: "Front-End",
        technologies: ["Angular", "ReactJS", "TypeScript"],
      },
      {
        role: "Desenvolvedor Full-Stack",
        company: "Elasticmind",
        period: "abr de 2024 - mar de 2025 (1 ano)",
        description:
          "Atuação em soluções escaláveis, unindo arquitetura sólida, performance e alto padrão de código.",
        stackType: "Full-stack",
        technologies: ["Angular", "ReactJS", "TypeScript"],
      },
    ],

    projects: [
      {
        id: "composisound",
        title: "ComposiSound",
        description:
          "Site oficial que apresenta o universo musical do compositor Eliel Anjos. Reúne suas principais obras, influências, processo criativo e experimentações sonoras em uma experiência visual imersiva, moderna e totalmente responsiva.",
        banner: "/images/projects/banner-composisound.png",
        technologies: ["TypeScript", "JavaScript", "NodeJS", "React"],
        link: "https://composisound.com",
      },
    ],

    certificates: [
      {
        id: "udemy-web-dev",
        platform: "Udemy",
        title: "Desenvolvimento Web",
        workload: "114.5h",
        image: "/images/certificates/certificado.svg",
        credentialUrl: "",
      },
      {
        id: "udemy-web-dev-2",
        platform: "Udemy",
        title: "Desenvolvimento Web",
        workload: "114.5h",
        image: "/images/certificates/certificado.svg",
        credentialUrl: "",
      },
      {
        id: "udemy-web-dev-3",
        platform: "Udemy",
        title: "Desenvolvimento Web",
        workload: "114.5h",
        image: "/images/certificates/certificado.svg",
        credentialUrl: "",
      },
    ],
  },
];
