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
  themeColors,
}: AboutMeProps) {
  const [showRobot, setShowRobot] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [buttonHover, setButtonHover] = useState(false);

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

  const componentStyle = {
    backgroundColor: themeColors?.color16 || "#040c16",
    //  backgroundColor: themeColors?.color3 || "#0f1a27",
  };

  const skillsStyle = {
    backgroundColor: themeColors?.color3 || "#0F1A27",
  };

  const robotStyle = {
    border: `1px solid rgba(${parseInt(
      (themeColors?.color12 || "#5AA5CF").slice(1, 3),
      16
    )}, ${parseInt(
      (themeColors?.color12 || "#5AA5CF").slice(3, 5),
      16
    )}, ${parseInt((themeColors?.color12 || "#5AA5CF").slice(5, 7), 16)}, 0.2)`,
    background: "rgba(0, 0, 0, 0.2)",
  };

  const barSubTitleStyle = {
    backgroundColor: themeColors?.color1 || "#27E7EC",
  };

  const barProfessionStyle = {
    backgroundColor: themeColors?.color2 || "#7072A2",
  };

  const iconStyle = {
    color: themeColors?.color1 || "#27E7EC",
  };

  const buttonStyle = {
    background: buttonHover
      ? `linear-gradient(to right, ${themeColors?.color4 || "#19A4B7"}, ${
          themeColors?.color1 || "#27E7EC"
        })`
      : `linear-gradient(to right, ${themeColors?.color1 || "#27E7EC"}, ${
          themeColors?.color4 || "#19A4B7"
        })`,
    color: themeColors?.color13 || "#1B334D",
    transform: buttonHover ? "scale(1.05)" : "scale(1)",
    transition: "transform 0.3s",
  };

  return (
    <section className={styles.component} style={componentStyle}>
      <section className={styles.container}>
        <div className={styles.inner}>
          <div className={styles.containerTitle}>
            <h1
              className={styles.title}
              style={{ color: themeColors?.color8 || "#F6F6F6" }}
            >
              Sobre Mim
            </h1>
          </div>

          <div className={styles.content}>
            {showRobot && (
              <div
                className={styles.robot}
                style={{
                  ...robotStyle,
                  opacity: animate ? 1 : 0,
                  transform: animate ? "translateX(0)" : "translateX(-80px)",
                  transition: "opacity 0.8s ease, transform 0.8s ease",
                }}
              >
                <Canvas camera={{ position: [0, 0.6, 5], fov: 42 }}>
                  <ambientLight
                    intensity={0.6}
                    color={themeColors?.color1 || "#27E7EC"}
                  />
                  <directionalLight position={[5, 8, 5]} intensity={1.2} />
                  <group position={[0, -0.2, 0]}>
                    <VoxelRobot themeColors={themeColors} />
                  </group>
                  <OrbitControls enableZoom={false} enablePan={false} />
                </Canvas>
              </div>
            )}

            <div
              className={styles.skills}
              style={{
                ...skillsStyle,
                opacity: animate ? 1 : 0,
                transform: animate ? "translateX(0)" : "translateX(80px)",
                transition: "opacity 0.8s ease, transform 0.8s ease",
                backgroundColor: themeColors?.color3 || "#0F1A27",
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

              <h2
                className={styles.subTitle}
                style={{ color: themeColors?.color8 || "#F6F6F6" }}
              >
                {personal.name}
              </h2>

              <div className={styles.containerBarSubTitle}>
                <div className={styles.barSubTitle} style={barSubTitleStyle} />
              </div>

              <div
                className={styles.profession}
                style={{ color: themeColors?.color8 || "#F6F6F6" }}
              >
                <h3>{personal.profession}</h3>
              </div>

              <div className={styles.containerBarProfession}>
                <div
                  className={styles.barProfession}
                  style={barProfessionStyle}
                />
              </div>

              <div className={styles.containerList}>
                {highlights.map((item, index) => (
                  <div
                    key={index}
                    className={styles.list}
                    style={{ color: themeColors?.color8 || "#F6F6F6" }}
                  >
                    <Code className={styles.icon} style={iconStyle} />
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>

              <div
                className={styles.titleTechnologies}
                style={{ color: themeColors?.color8 || "#F6F6F6" }}
              >
                <Code className={styles.icon} style={iconStyle} />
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
                <div
                  className={styles.barTechnologies}
                  style={barProfessionStyle}
                />
              </div>

              <div className={styles.containerButton}>
                <button
                  className={styles.button}
                  onMouseEnter={() => setButtonHover(true)}
                  onMouseLeave={() => setButtonHover(false)}
                  style={buttonStyle}
                >
                  Explorar projetos
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
