import styles from "./page.module.css";

import SideBar from "@/components/SideBar";

import Description from "@/components/Description";

import AboutMe from "@/components/AboutMe";
import MySkills from "@/components/MySkills";
import Experiences from "@/components/Experiences";

export default function Portfolio() {
  return (
    <main className={styles.container}>
      <SideBar>
        <Description />
        <AboutMe />
        <MySkills />
        <Experiences />
      </SideBar>
    </main>
  );
}
