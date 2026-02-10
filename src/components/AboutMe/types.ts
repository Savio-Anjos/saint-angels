import { AboutItem, Technology, ThemeColors } from "@/data/portfolios/types";

export type AboutMeProps = {
  personal: {
    name: string;
    image: string;
    profession: string;
    experienceYears: string;
  };
  highlights: AboutItem[];
  technologies: Technology[];
  themeColors?: ThemeColors;
};
