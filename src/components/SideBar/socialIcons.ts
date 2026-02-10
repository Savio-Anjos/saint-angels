import { Instagram, Linkedin, GitHub } from "react-feather";
import { SocialLink } from "@/data/portfolios/types";

export const socialIconMap: Record<
  SocialLink["type"],
  React.ComponentType<any>
> = {
  instagram: Instagram,
  linkedin: Linkedin,
  github: GitHub,
};
