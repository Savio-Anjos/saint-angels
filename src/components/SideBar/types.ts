import { ReactNode } from "react";
import { PortfolioProfile, ThemeColors } from "@/data/portfolios/types";

export interface SideBarProps {
  children: ReactNode;
  portfolio: PortfolioProfile;
  themeColors: ThemeColors | undefined;
}
