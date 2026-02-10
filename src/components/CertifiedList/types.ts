import { Certificate, ThemeColors } from "@/data/portfolios/types";

export interface CertifiedListProps {
  certificates: Certificate[];
  showAll: boolean;
  themeColors?: ThemeColors;
}
