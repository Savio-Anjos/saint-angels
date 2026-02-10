import { portfolios } from "@/data/portfolios/portfolios";
import { PortfolioProfile } from "@/data/portfolios/types";

export function getPortfolioBySlug(slug: string): PortfolioProfile | undefined {
  return portfolios.find((portfolio) => portfolio.slug === slug);
}

export function getAllPortfolioSlugs() {
  return portfolios.map((portfolio) => portfolio.slug);
}
