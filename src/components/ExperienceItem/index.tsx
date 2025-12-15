import styles from "./styles.module.css";
import { ExperienceListItem } from "../ExperienceList";
import { ExperienceCardItem } from "../ExperienceCard";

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
      <ExperienceListItem {...list} isLast={isLast} />
      <ExperienceCardItem {...card} />
    </div>
  );
};

export default ExperienceItem;
