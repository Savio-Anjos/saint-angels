import { PortfolioProfile } from "./types";

export const savioAnjosPortfolio: PortfolioProfile = {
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
      { text: "3+ anos de experiência" },
      { text: "Especialista em React & Node.js" },
      { text: "Arquiteturas Escaláveis" },
    ],
    technologies: [
      {
        name: "TypeScript",
        category: "core",
        background: "#1b334d",
        color: "#19a4b7",
        borderColor: "#19a4b7",
      },

      {
        name: "React",
        category: "core",
        background: "#19a4b74d",
        color: "#19a4b7",
        borderColor: "#27e7ec",
      },
      {
        name: "Node.js",
        category: "core",
        background: "#1683864d",
        color: "#168386",
        borderColor: "#139a8d",
      },
    ],
  },

  skills: [
    {
      name: "JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
    },
    {
      name: "TypeScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    },
    {
      name: "React",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    },
    {
      name: "Next.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
    },
    {
      name: "Angular",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg",
    },
    {
      name: "SCSS",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sass/sass-original.svg",
    },

    {
      name: "Tailwind CSS",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    },
    {
      name: "Node.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "Fastfy",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastify/fastify-original.svg",
    },
    {
      name: "Docker",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
    },
    {
      name: "Cypress",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cypressio/cypressio-original.svg",
    },
    {
      name: "Vitest",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitest/vitest-original.svg",
    },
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
    {
      role: "Desenvolvedor Full-Stack Pleno",
      company: "Saludii",
      period: "mar de 2025 - jun de 2025 (4 meses)",
      description:
        "Atuação como Desenvolvedor Full-stack em projetos escaláveis utilizando o ecossistema RedwoodJS, com foco em performance, segurança e boa experiência do usuário.",
      stackType: "Full-stack",
      technologies: ["Typescript", "NodeJS", "ReactJS"],
    },
    {
      role: "Desenvolvedor Full-Stack Pleno",
      company: "GameGather",
      period: "jun de 2025 - jan de 2026 (7 meses)",
      description:
        "Atuação como Desenvolvedor Full-stack, focando na criação de soluções inovadoras para a comunidade gamer, utilizando tecnologias modernas para garantir alta performance e escalabilidade.",
      stackType: "Full-stack",
      technologies: ["Typescript", "ReactJS", "Python"],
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

  training: [
    {
      degree: "Engenharia de Software",
      institution: "Universidade Anhanguera",
      status: "Cursando - 4º Semestre",
      period: "2023 - 2025",
      logo: "/portfolios/Training/logo-unopar.png",
      courses: [
        { name: "Desenvolvimento de Software" },
        { name: "Arquitetura de Sistemas" },
        { name: "Engenharia de Requisitos" },
      ],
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
      credentialUrl: "https://loiane.training/certificado/RZZFUjue8WbKejllRJ6R",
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
  contact: {
    email: "savioanjos2020@gmail.com",
    phone: "73 9903-1924",
  },
  themeColors: {
    color1: "#27E7EC",
    color2: "#7072A2",
    color3: "#0F1A27",
    color4: "#19A4B7",
    color5: "#168386",
    color6: "#D4B45C",
    color7: "#CFD0D0",
    color8: "#F6F6F6",
    color9: "#98A3A9",
    color10: "#1E546E",
    color11: "#5AA5CF",
    color12: "#1B334D",
    color13: "#00142C",
    color14: "#3495C4",
    color15: "#040C16",
    color16: "#07111B",
  },
};

// themeColors: {
//   color1: "#2EFFA0",
//   color2: "#7FAFA0",
//   color3: "#0B1F17",
//   color4: "#1FBF84",
//   color5: "#168F6A",
//   color6: "#B4D45C",
//   color7: "#CFE6DD",
//   color8: "#F4FFFB",
//   color9: "#94B3A8",
//   color10: "#144D3A",
//   color11: "#5AD4A2",
//   color12: "#123B2E",
//   color13: "#071A13",
//   color14: "#34CFA1",
//   color15: "#040E0A",
//   color16: "#07140F",
//   color17: "#07140F",
// },

// themeColors: {
//   color1: "#FF4D4F",
//   color2: "#B87A7A",
//   color3: "#1A0505",
//   color4: "#E53935",
//   color5: "#B71C1C",
//   color6: "#D4B45C",
//   color7: "#E6CFCF",
//   color8: "#FFF5F5",
//   color9: "#BFA0A0",
//   color10: "#4D1414",
//   color11: "#FF8A80",
//   color12: "#2B0B0B",
//   color13: "#120303",
//   color14: "#FF6B6B",
//   color15: "#0A0202",
//   color16: "#1A0505",
//   color17: "#1A0505",
// },

// themeColors: {
//   color1: "#FFD84D",
//   color2: "#BFAF6A",
//   color3: "#1A1605",
//   color4: "#FFC933",
//   color5: "#C9A227",
//   color6: "#E0B84A",
//   color7: "#EDE3C7",
//   color8: "#FFFBEA",
//   color9: "#B8AE8A",
//   color10: "#4A3F12",
//   color11: "#FFE27A",
//   color12: "#2E2608",
//   color13: "#120E02",
//   color14: "#FFD84D",
//   color15: "#0A0801",
//   color16: "#1A1605",
//   color17: "#1A1605",
// },
