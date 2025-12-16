import styles from "./styles.module.css";

import { Experience } from "../Experience";
import { CardTechnologies } from "../CardTechnologies";

interface Props {
  list: {
    title: string;
    company: string;
    date: string;
    description: string;
  };
  card: {
    title: string;
    technologies: string[];
  };
  isLast?: boolean;
}

const ExperienceItem: React.FC<Props> = ({ list, card, isLast }) => {
  return (
    <div className={styles.item}>
      <Experience {...list} isLast={isLast} />
      <CardTechnologies {...card} />
    </div>
  );
};

export default ExperienceItem;
