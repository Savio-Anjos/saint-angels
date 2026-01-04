import { ThemeColors } from "@/data/portfolios/types";

export interface ExperienceProps {
  title: string;
  company: string;
  startDate: string;
  endDate?: string;
  description: string;
  isLast?: boolean;
  themeColors?: ThemeColors;
}
