import { ReactNode } from "react";
import { PortfolioProfile } from "@/data/portfolios/types";

export interface SideBarProps {
  children: ReactNode;
  portfolio: Pick<PortfolioProfile, "personal" | "socialLinks">;
}
