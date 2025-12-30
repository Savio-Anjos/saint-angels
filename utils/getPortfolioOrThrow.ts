import { portfolios } from "@/data/portfolios/portfolios";
import { PortfolioProfile } from "@/data/portfolios/types";
import { notFound } from "next/navigation";

export function getPortfolioOrThrow(slug: string): PortfolioProfile {
  const portfolio = portfolios.find((p) => p.slug === slug);

  if (!portfolio) {
    notFound();
  }

  return portfolio;
}
