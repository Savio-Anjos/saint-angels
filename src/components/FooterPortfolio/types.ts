export interface FooterPortfolioProps {
  name: string;
  socialLinks: {
    type: "instagram" | "linkedin" | "github";
    url: string;
  }[];
}
