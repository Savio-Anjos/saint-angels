"use client";

import styles from "./styles.module.css";

import fotoSavio from "@/../public/ProfileImages/savio-anjos.jpeg";

import Image from "next/image";

import { Code } from "react-feather";
import VoxelRobot from "../Three/VoxelRobot";
import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

export default function AboutMe() {
  return (
    <main className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>Sobre Mim</h1>
      </div>
      <section>
        <section className={styles.content}>
          <div className={styles.containerRobot}>
            <div
              className={`${styles.robot} h-[500px] lg:h-[600px] w-full relative rounded-3xl border border-primary/20 bg-black/20 backdrop-blur-sm overflow-hidden shadow-2xl`} // Adicionei altura e estilos do base aqui
            >
              <Canvas
                camera={{ position: [0, 0.6, 5], fov: 42 }}
                style={{ height: "100%", width: "100%" }}
              >
                <ambientLight intensity={0.6} color={"#ccffff"} />
                <directionalLight
                  position={[5, 8, 5]}
                  intensity={1.2}
                  color={"#ffffff"}
                />
                <pointLight
                  position={[2, 3, 2]}
                  intensity={1.5}
                  color={"#00E5FF"}
                />
                <pointLight
                  position={[-3, -2, -3]}
                  intensity={0.8}
                  color={"#0055ff"}
                />
                <spotLight
                  position={[0, 6, 2]}
                  angle={0.35}
                  penumbra={0.4}
                  intensity={1.0}
                  color={"#00E5FF"}
                />
                <group position={[0, -0.2, 0]}>
                  <VoxelRobot />
                </group>
                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  maxPolarAngle={Math.PI / 2.2}
                  minPolarAngle={Math.PI / 3.6}
                />{" "}
              </Canvas>
            </div>
          </div>

          <div className={styles.skills}>
            <div className={styles.user}>
              <div className={styles.perfil}>
                <Image
                  src={fotoSavio}
                  alt="Sávio Anjos"
                  className={styles.perfilImage}
                  priority
                />
              </div>
            </div>

            <div>
              <h2 className={styles.subTitle}>Sávio Anjos</h2>
            </div>

            <div className={styles.containerBarSubTitle}>
              <div className={styles.barSubTitle}></div>
            </div>

            <div className={styles.profession}>
              <h3>Software Developer</h3>
            </div>

            <div className={styles.containerBarProfession}>
              <div className={styles.barProfession}></div>
            </div>

            <div className={styles.containerList}>
              <div className={styles.list}>
                <Code className={styles.icon} /> <p>Full-Stack Developer</p>{" "}
              </div>
              <div className={styles.list}>
                <Code className={styles.icon} /> <p>2+ anos de experiência</p>
              </div>
              <div className={styles.list}>
                <Code className={styles.icon} />{" "}
                <p>Especialista em React & Node.js</p>{" "}
              </div>
              <div className={styles.list}>
                <Code className={styles.icon} /> <p>Arquiteturas Escaláveis</p>{" "}
              </div>
            </div>

            <div className={styles.containerTechnologies}>
              <div className={styles.titleTechnologies}>
                <Code className={styles.icon} />
                <h3>Tecnologias Principais</h3>
              </div>

              <div className={styles.containerOptionsTechnologies}>
                <div className={styles.technologies}>
                  <p className={styles.coreTechnologies}>JavaScript</p>
                  <p
                    className={`${styles.coreTechnologies} ${styles.TechnologiesDifferential}`}
                  >
                    TypeScript
                  </p>
                  <p className={styles.coreTechnologies}>React</p>
                </div>
              </div>

              <div className={styles.containerBarTechnologies}>
                <div className={styles.barTechnologies}></div>
              </div>
            </div>

            <div className={styles.containerButton}>
              <button className={styles.button}>Explorar projetos</button>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
