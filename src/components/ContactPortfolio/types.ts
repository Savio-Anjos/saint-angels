import { ContactInfo } from "@/data/portfolios/types";

export interface ContactProps {
  contact: ContactInfo;
  socialLinks: {
    type: "github" | "linkedin" | "instagram";
    url: string;
  }[];
}
