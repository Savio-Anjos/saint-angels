export interface SocialLink {
  type: "instagram" | "linkedin" | "github";
  url: string;
}

export interface HeroSection {
  name: string;
  role: string;
  description: string;
  highlight: string;
  actions: {
    label: string;
    action: "projects" | "download-cv";
  }[];
}

export interface AboutItem {
  text: string;
}

export interface Technology {
  name: string;
  category: "core" | "secondary";
  background: string;
  color: string;
  borderColor: string;

  buttonStyle?: {
    bg?: string;
    color?: string;
    border?: string;
  };
}

export interface Skill {
  name: string;
  icon: string;
}

export interface Experience {
  role: string;
  company: string;

  startDate: string; // formato: "YYYY-MM"
  endDate?: string; // se não existir = atual

  description: string;
  stackType: "Front-End" | "Full-stack" | "Back-End" | "Design";
  technologies: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  banner: string;
  technologies: string[];
  link?: string;
  circleColor?: string;
}

export interface TrainingCourse {
  name: string;
}

export interface Training {
  degree: string;
  institution: string;
  status: string;
  period: string;
  logo: string;
  courses: TrainingCourse[];
}

export interface Certificate {
  id: string;
  platform: string;
  title: string;
  workload: string;
  image: string;
  credentialUrl?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
}

export interface ThemeColors {
  color1: string;
  color2: string;
  color3: string;
  color4: string;
  color5: string;
  color6: string;
  color7: string;
  color8: string;
  color9: string;
  color10: string;
  color11: string;
  color12: string;
  color13: string;
  color14: string;
  color15: string;
  color16: string;
}

export interface PortfolioProfile {
  slug: string;
  personal: {
    name: string;
    image: string;
    profession: string;
    experienceYears: string;
  };
  socialLinks: SocialLink[];
  hero: HeroSection;
  about: {
    highlights: AboutItem[];
    technologies: Technology[];
  };
  skills: Skill[];
  experiences: Experience[];
  projects: Project[];
  certificates: Certificate[];
  training?: Training[];
  contact: ContactInfo;
  themeColors?: ThemeColors;
}
