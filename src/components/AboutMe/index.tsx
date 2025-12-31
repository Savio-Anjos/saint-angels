"use client";

import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import Image from "next/image";

import { Code } from "react-feather";
import VoxelRobot from "@/components/Three/VoxelRobot";
import { TechCard } from "@/components/TechCard";

import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

import { AboutMeProps } from "./types";

export default function AboutMe({
  personal,
  highlights,
  technologies,
}: AboutMeProps) {
  const [showRobot, setShowRobot] = useState(false);
  const [animate, setAnimate] = useState(false);

  console.log(technologies);

  useEffect(() => {
    const handleResize = () => {
      setShowRobot(window.innerWidth >= 1500);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={styles.component}>
      <section className={styles.container}>
        <div className={styles.inner}>
          <div className={styles.containerTitle}>
            <h1 className={styles.title}>Sobre Mim</h1>
          </div>

          <div className={styles.content}>
            {showRobot && (
              <div
                className={styles.robot}
                style={{
                  opacity: animate ? 1 : 0,
                  transform: animate ? "translateX(0)" : "translateX(-80px)",
                  transition: "opacity 0.8s ease, transform 0.8s ease",
                }}
              >
                <Canvas camera={{ position: [0, 0.6, 5], fov: 42 }}>
                  <ambientLight intensity={0.6} color="#ccffff" />
                  <directionalLight position={[5, 8, 5]} intensity={1.2} />
                  <group position={[0, -0.2, 0]}>
                    <VoxelRobot />
                  </group>
                  <OrbitControls enableZoom={false} enablePan={false} />
                </Canvas>
              </div>
            )}

            <div
              className={styles.skills}
              style={{
                opacity: animate ? 1 : 0,
                transform: animate ? "translateX(0)" : "translateX(80px)",
                transition: "opacity 0.8s ease, transform 0.8s ease",
              }}
            >
              <div className={styles.user}>
                <Image
                  src={personal.image}
                  alt={personal.name}
                  className={styles.perfilImage}
                  width={220}
                  height={220}
                  priority
                />
              </div>

              <h2 className={styles.subTitle}>{personal.name}</h2>

              <div className={styles.containerBarSubTitle}>
                <div className={styles.barSubTitle} />
              </div>

              <div className={styles.profession}>
                <h3>{personal.profession}</h3>
              </div>

              <div className={styles.containerBarProfession}>
                <div className={styles.barProfession} />
              </div>

              <div className={styles.containerList}>
                {highlights.map((item, index) => (
                  <div key={index} className={styles.list}>
                    <Code className={styles.icon} />
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>

              <div className={styles.titleTechnologies}>
                <Code className={styles.icon} />
                <h3>Tecnologias Principais</h3>
              </div>

              <div className={styles.containerOptionsTechnologies}>
                {technologies.map((tech) => (
                  <TechCard
                    key={tech.name}
                    label={tech.name}
                    color={tech.color}
                    background={tech.background}
                    borderColor={tech.borderColor}
                  />
                ))}
              </div>

              <div className={styles.containerBarTechnologies}>
                <div className={styles.barTechnologies} />
              </div>

              <div className={styles.containerButton}>
                <button className={styles.button}>Explorar projetos</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
