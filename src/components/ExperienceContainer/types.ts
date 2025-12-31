import { Experience, ThemeColors } from "@/data/portfolios/types";

export type ExperienceContainerProps = {
  experience: Experience;
  isLast?: boolean;
  themeColors?: ThemeColors;
};
