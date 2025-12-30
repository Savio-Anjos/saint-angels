import { PortfolioProfile } from "./types";

export const portfolios: PortfolioProfile[] = [
  {
    slug: "savio-anjos",

    personal: {
      name: "Sávio Anjos",
      image: "/portfolios/ProfileImages/savio-anjos.jpeg",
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
        { name: "TypeScript", category: "core" },
        { name: "React", category: "core" },
        { name: "Node.js", category: "core" },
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
        banner: "/portfolios/ProjectBanners/banner-composisound.png",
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
        image:
          "/portfolios/Certificates/SavioAnjos/desenvolvimento-web-completo.jpg",
        credentialUrl:
          "https://www.udemy.com/certificate/UC-20620d27-8c3c-49ad-b727-511f9041e8b2/",
      },
      {
        id: "git-e-github",
        platform: "Udemy",
        title: "Git e GitHub ",
        workload: "8.5h",
        image: "/portfolios/Certificates/SavioAnjos/git-e-github.jpg",
        credentialUrl:
          "https://www.udemy.com/certificate/UC-2120dd38-545e-4fe1-8a75-98486c1cbf96/",
      },
      {
        id: "projeto-node-react-typescript",
        platform: "Udemy",
        title: "Projeto Completo NodeJS, React, React Native, TypeScript",
        workload: "23.5h",
        image:
          "/portfolios/Certificates/SavioAnjos/projeto-node-react-typescript.jpg",
        credentialUrl:
          "https://www.udemy.com/certificate/UC-3580cfd5-cfda-424e-b3c6-74e93a4eac76/",
      },
      {
        id: "react-native",
        platform: "Udemy",
        title: "React Native",
        workload: "25h",
        image: "/portfolios/Certificates/SavioAnjos/react-native.jpg",
        credentialUrl:
          "https://www.udemy.com/certificate/UC-411d6404-4006-4521-bc3c-815eba058d3d/",
      },

      {
        id: "angular",
        platform: "Loiane Training",
        title: "Angular",
        workload: "28h",
        image: "/portfolios/Certificates/SavioAnjos/angular.png",
        credentialUrl:
          "https://loiane.training/certificado/RZZFUjue8WbKejllRJ6R",
      },
      {
        id: "minecurso-java",
        platform: "Rocketseat",
        title: "Curso de Java",
        workload: "4h",
        image: "/portfolios/Certificates/SavioAnjos/minecurso-java.png",
        credentialUrl:
          "https://app.rocketseat.com.br/certificates/12399283-5f6c-443e-ad8b-aa8404c9d5a8",
      },
      {
        id: "nlw-expert-node",
        platform: "Rocketseat",
        title: "NLW Expert Trilha Node",
        workload: "5h",
        image: "/portfolios/Certificates/SavioAnjos/nlw-expert-node.png",
        credentialUrl:
          "https://app.rocketseat.com.br/certificates/6c25a220-542f-42ef-ac84-9b3d31a357dc",
      },
      {
        id: "nlw-expert-react",
        platform: "Rocketseat",
        title: "NLW Expert Trilha React",
        workload: "5h",
        image: "/portfolios/Certificates/SavioAnjos/nlw-expert-react.png",
        credentialUrl:
          "https://app.rocketseat.com.br/certificates/093b971f-38da-4d56-b215-79dd8e0caf8d",
      },
      {
        id: "fundamentos-do-react",
        platform: "Rocketseat",
        title: "Fundamentos do React",
        workload: "6h",
        image: "/portfolios/Certificates/SavioAnjos/fundamentos-do-react.png",
        credentialUrl:
          "https://app.rocketseat.com.br/certificates/7859b7e0-3f0a-494b-a2ec-1583b741390b",
      },
    ],
  },

  {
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
        "Olá, sou Mônica, Designer UI/UX focada em criar experiências digitais intuitivas, acessíveis e visualmente impactantes. Acredito que design vai além da estética — ele resolve problemas reais.",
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
        { name: "Figma", category: "core" },
        { name: "UX Research", category: "core" },
        { name: "Design System", category: "core" },
      ],
    },

    skills: [
      { name: "Figma", icon: "/icons/figma.svg" },
      { name: "UX Research", icon: "/icons/ux.svg" },
      { name: "UI Design", icon: "/icons/ui.svg" },
      { name: "Design System", icon: "/icons/design-system.svg" },
      { name: "Prototyping", icon: "/icons/prototype.svg" },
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
      },
    ],

    certificates: [
      {
        id: "ui-ux-figma",
        platform: "Udemy",
        title: "UI/UX Design com Figma",
        workload: "20h",
        image: "/portfolios/Certificates/MonicaAnjos/ui-ux-figma.jpg",
        credentialUrl: "",
      },
      {
        id: "design-system",
        platform: "Rocketseat",
        title: "Design System",
        workload: "10h",
        image: "/portfolios/Certificates/MonicaAnjos/design-system.png",
        credentialUrl: "",
      },
      {
        id: "ux-research",
        platform: "Coursera",
        title: "UX Research Fundamentals",
        workload: "12h",
        image: "/portfolios/Certificates/MonicaAnjos/ux-research.png",
        credentialUrl: "",
      },
    ],
  },
];
