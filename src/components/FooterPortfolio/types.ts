import { ThemeColors } from "@/data/portfolios/types";

export interface FooterPortfolioProps {
  name: string;
  socialLinks: {
    type: "instagram" | "linkedin" | "github";
    url: string;
  }[];
  themeColors?: ThemeColors;
}
