import { ThemeColors } from "@/data/portfolios/types";

export type ExperienceProps = {
  title: string;
  company: string;
  date: string;
  description: string;
  isLast?: boolean;
  themeColors?: ThemeColors;
};
