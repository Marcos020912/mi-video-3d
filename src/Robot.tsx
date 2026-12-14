import React, { useMemo } from "react";
import * as THREE from "three";

export interface RobotPose {
  bodyY?: number;
  bodyRotY?: number;
  torsoRotX?: number;
  torsoRotZ?: number;
  headRotX?: number;
  headRotY?: number;
  headRotZ?: number;
  rightShoulderRotX?: number;
  rightShoulderRotZ?: number;
  rightElbowRotX?: number;
  rightElbowRotZ?: number;
  rightWristRotZ?: number;
  leftShoulderRotX?: number;
  leftShoulderRotZ?: number;
  leftElbowRotX?: number;
}

interface RobotProps {
  pose?: RobotPose;
}

export const Robot: React.FC<RobotProps> = ({ pose = {} }) => {
  const materials = useMemo(() => {
    const silver = new THREE.MeshStandardMaterial({
      color: "#cfd4dc",
      metalness: 0.78,
      roughness: 0.25,
    });
    const darkMetal = new THREE.MeshStandardMaterial({
      color: "#232730",
      metalness: 0.68,
      roughness: 0.42,
    });
    const gunmetal = new THREE.MeshStandardMaterial({
      color: "#4a5260",
      metalness: 0.75,
      roughness: 0.34,
    });
    const gold = new THREE.MeshStandardMaterial({
      color: "#c89d46",
      metalness: 0.85,
      roughness: 0.22,
    });
    const blueArmor = new THREE.MeshStandardMaterial({
      color: "#1e5b9c",
      metalness: 0.72,
      roughness: 0.28,
    });
    const cyanGlow = new THREE.MeshStandardMaterial({
      color: "#8ff0ff",
      emissive: "#2cd4ff",
      emissiveIntensity: 2.4,
      roughness: 0.15,
      metalness: 0.1,
    });

    return { silver, darkMetal, gunmetal, gold, blueArmor, cyanGlow };
  }, []);

  const {
    bodyY = 0,
    bodyRotY = 0,
    torsoRotX = 0,
    torsoRotZ = 0,
    headRotX = 0,
    headRotY = 0,
    headRotZ = 0,
    rightShoulderRotX = 0.08,
    rightShoulderRotZ = -0.14,
    rightElbowRotX = -0.22,
    rightElbowRotZ = 0,
    rightWristRotZ = 0,
    leftShoulderRotX = 0.06,
    leftShoulderRotZ = 0.14,
    leftElbowRotX = -0.18,
  } = pose;

  return (
    <group position={[0, bodyY, 0]} rotation={[0, bodyRotY, 0]}>
      {/* PELVIS / CADERA */}
      <group position={[0, 0.96, 0]}>
        <mesh material={materials.darkMetal} castShadow receiveShadow>
          <boxGeometry args={[0.24, 0.12, 0.16]} />
        </mesh>
        {/* Placa frontal de pelvis */}
        <mesh position={[0, -0.02, 0.075]} material={materials.silver} castShadow>
          <boxGeometry args={[0.14, 0.13, 0.04]} />
        </mesh>
        {/* Cinturón dorado */}
        <mesh position={[0, 0.05, 0.01]} material={materials.gold} castShadow>
          <boxGeometry args={[0.26, 0.03, 0.18]} />
        </mesh>
        {/* Placas laterales de cadera */}
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.14, 0.01, 0]}>
            <mesh material={materials.silver} castShadow>
              <boxGeometry args={[0.05, 0.1, 0.15]} />
            </mesh>
            <mesh position={[side * 0.02, -0.02, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.gunmetal}>
              <cylinderGeometry args={[0.045, 0.045, 0.03, 16]} />
            </mesh>
          </group>
        ))}

        {/* PIERNA IZQUIERDA */}
        <Leg side={1} materials={materials} />
        {/* PIERNA DERECHA */}
        <Leg side={-1} materials={materials} />
      </group>

      {/* TORSO */}
      <group position={[0, 1.04, 0]} rotation={[torsoRotX, 0, torsoRotZ]}>
        {/* Abdomen segmentado */}
        {[0, 1, 2].map((i) => (
          <group key={i} position={[0, 0.06 + i * 0.075, 0]}>
            <mesh material={materials.darkMetal} castShadow>
              <cylinderGeometry args={[0.115 + i * 0.012, 0.105 + i * 0.01, 0.06, 16]} />
            </mesh>
            <mesh position={[0, 0, 0.06]} material={materials.gunmetal} castShadow>
              <boxGeometry args={[0.14 + i * 0.015, 0.045, 0.07]} />
            </mesh>
            {/* Vértebras traseras */}
            <mesh position={[0, 0, -0.07]} material={materials.gunmetal} castShadow>
              <boxGeometry args={[0.09, 0.05, 0.05]} />
            </mesh>
          </group>
        ))}

        {/* Pecho / Caja torácica */}
        <group position={[0, 0.36, 0]}>
          <mesh material={materials.darkMetal} castShadow receiveShadow>
            <boxGeometry args={[0.34, 0.24, 0.2]} />
          </mesh>
          {/* Placas pectorales plateadas */}
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 0.09, 0.02, 0.085]}
              rotation={[0.08, side * -0.12, 0]}
              material={materials.silver}
              castShadow
            >
              <boxGeometry args={[0.15, 0.17, 0.05]} />
            </mesh>
          ))}
          {/* Acentos azules y dorados en el pecho */}
          <mesh position={[0, -0.06, 0.105]} material={materials.blueArmor} castShadow>
            <boxGeometry args={[0.22, 0.04, 0.025]} />
          </mesh>
          <mesh position={[0, 0.11, 0.08]} material={materials.gold} castShadow>
            <boxGeometry args={[0.24, 0.025, 0.04]} />
          </mesh>

          {/* Núcleo del pecho */}
          <group position={[0, 0.02, 0.11]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.gold}>
              <cylinderGeometry args={[0.042, 0.042, 0.02, 6]} />
            </mesh>
            <mesh position={[0, 0, 0.008]} rotation={[Math.PI / 2, 0, 0]} material={materials.cyanGlow}>
              <cylinderGeometry args={[0.028, 0.028, 0.02, 16]} />
            </mesh>
          </group>

          {/* Espalda y núcleo trasero */}
          <mesh position={[0, 0.02, -0.095]} material={materials.silver} castShadow>
            <boxGeometry args={[0.28, 0.2, 0.04]} />
          </mesh>
          <mesh position={[0, 0.03, -0.115]} material={materials.cyanGlow}>
            <boxGeometry args={[0.05, 0.07, 0.02]} />
          </mesh>

          {/* CUELLO Y CABEZA */}
          <group position={[0, 0.15, 0]}>
            <mesh position={[0, 0.04, 0]} material={materials.darkMetal} castShadow>
              <cylinderGeometry args={[0.05, 0.06, 0.1, 14]} />
            </mesh>
            <mesh position={[0, 0.04, 0.035]} material={materials.cyanGlow}>
              <boxGeometry args={[0.03, 0.05, 0.02]} />
            </mesh>

            <group position={[0, 0.16, 0]} rotation={[headRotX, headRotY, headRotZ]}>
              {/* Cráneo */}
              <mesh material={materials.silver} castShadow>
                <sphereGeometry args={[0.105, 24, 24]} />
              </mesh>
              {/* Rostro / placa facial */}
              <mesh position={[0, -0.015, 0.065]} material={materials.silver} castShadow>
                <boxGeometry args={[0.115, 0.13, 0.07]} />
              </mesh>
              {/* Mentón */}
              <mesh position={[0, -0.075, 0.068]} material={materials.gunmetal} castShadow>
                <boxGeometry args={[0.075, 0.035, 0.06]} />
              </mesh>
              {/* Ojos brillantes */}
              {[-1, 1].map((side) => (
                <group key={side} position={[side * 0.034, 0.012, 0.098]}>
                  <mesh material={materials.darkMetal}>
                    <boxGeometry args={[0.034, 0.018, 0.012]} />
                  </mesh>
                  <mesh position={[0, 0, 0.004]} material={materials.cyanGlow}>
                    <sphereGeometry args={[0.011, 12, 12]} />
                  </mesh>
                </group>
              ))}
              {/* Orejas / sensores laterales */}
              {[-1, 1].map((side) => (
                <mesh
                  key={side}
                  position={[side * 0.105, 0, 0]}
                  rotation={[0, 0, Math.PI / 2]}
                  material={materials.gunmetal}
                >
                  <cylinderGeometry args={[0.028, 0.028, 0.02, 14]} />
                </mesh>
              ))}
            </group>
          </group>

          {/* BRAZO DERECHO (el que saluda, lado -X en espacio del personaje mirando a +Z) */}
          <group
            position={[-0.22, 0.07, 0]}
            rotation={[rightShoulderRotX, 0, rightShoulderRotZ]}
          >
            <Arm
              side={-1}
              materials={materials}
              elbowRotX={rightElbowRotX}
              elbowRotZ={rightElbowRotZ}
              wristRotZ={rightWristRotZ}
            />
          </group>

          {/* BRAZO IZQUIERDO */}
          <group
            position={[0.22, 0.07, 0]}
            rotation={[leftShoulderRotX, 0, leftShoulderRotZ]}
          >
            <Arm
              side={1}
              materials={materials}
              elbowRotX={leftElbowRotX}
              elbowRotZ={0}
              wristRotZ={0}
            />
          </group>
        </group>
      </group>
    </group>
  );
};

interface PartMaterials {
  silver: THREE.MeshStandardMaterial;
  darkMetal: THREE.MeshStandardMaterial;
  gunmetal: THREE.MeshStandardMaterial;
  gold: THREE.MeshStandardMaterial;
  blueArmor: THREE.MeshStandardMaterial;
  cyanGlow: THREE.MeshStandardMaterial;
}

const Arm: React.FC<{
  side: 1 | -1;
  materials: PartMaterials;
  elbowRotX: number;
  elbowRotZ: number;
  wristRotZ: number;
}> = ({ side, materials, elbowRotX, elbowRotZ, wristRotZ }) => {
  return (
    <group>
      {/* Hombrera */}
      <mesh material={materials.darkMetal} castShadow>
        <sphereGeometry args={[0.06, 16, 16]} />
      </mesh>
      <mesh position={[side * 0.025, 0.02, 0]} material={materials.silver} castShadow>
        <boxGeometry args={[0.09, 0.09, 0.11]} />
      </mesh>
      <mesh position={[side * 0.03, -0.02, 0.04]} material={materials.gold} castShadow>
        <boxGeometry args={[0.07, 0.02, 0.04]} />
      </mesh>

      {/* Bíceps / brazo superior */}
      <mesh position={[0, -0.14, 0]} material={materials.darkMetal} castShadow>
        <cylinderGeometry args={[0.042, 0.036, 0.22, 14]} />
      </mesh>
      <mesh position={[side * 0.012, -0.14, 0.015]} material={materials.silver} castShadow>
        <boxGeometry args={[0.065, 0.16, 0.065]} />
      </mesh>

      {/* Codo y antebrazo */}
      <group position={[0, -0.27, 0]} rotation={[elbowRotX, 0, elbowRotZ]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={materials.gunmetal} castShadow>
          <cylinderGeometry args={[0.036, 0.036, 0.07, 14]} />
        </mesh>
        {/* Antebrazo */}
        <mesh position={[0, -0.13, 0]} material={materials.silver} castShadow>
          <cylinderGeometry args={[0.044, 0.034, 0.22, 14]} />
        </mesh>
        <mesh position={[side * 0.025, -0.12, 0.01]} material={materials.blueArmor} castShadow>
          <boxGeometry args={[0.02, 0.12, 0.045]} />
        </mesh>
        <mesh position={[0, -0.05, 0.032]} material={materials.gold} castShadow>
          <boxGeometry args={[0.05, 0.025, 0.02]} />
        </mesh>

        {/* Muñeca y Mano */}
        <group position={[0, -0.26, 0]} rotation={[0, 0, wristRotZ]}>
          <mesh material={materials.darkMetal} castShadow>
            <boxGeometry args={[0.055, 0.07, 0.032]} />
          </mesh>
          {/* Palma */}
          <mesh position={[0, -0.02, 0.01]} material={materials.silver} castShadow>
            <boxGeometry args={[0.052, 0.055, 0.022]} />
          </mesh>
          {/* Dedos */}
          {[-0.018, -0.006, 0.006, 0.018].map((x, idx) => (
            <mesh
              key={idx}
              position={[x, -0.065, 0.005]}
              rotation={[0.12, 0, 0]}
              material={materials.gunmetal}
              castShadow
            >
              <boxGeometry args={[0.01, 0.045, 0.012]} />
            </mesh>
          ))}
          {/* Pulgar */}
          <mesh
            position={[-side * 0.032, -0.03, 0.015]}
            rotation={[0, 0, side * 0.4]}
            material={materials.gunmetal}
            castShadow
          >
            <boxGeometry args={[0.012, 0.035, 0.014]} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

const Leg: React.FC<{ side: 1 | -1; materials: PartMaterials }> = ({
  side,
  materials,
}) => {
  return (
    <group position={[side * 0.1, -0.05, 0]}>
      {/* Articulación cadera */}
      <mesh material={materials.darkMetal} castShadow>
        <sphereGeometry args={[0.055, 14, 14]} />
      </mesh>
      {/* Muslo */}
      <mesh position={[0, -0.2, 0]} material={materials.darkMetal} castShadow>
        <cylinderGeometry args={[0.062, 0.05, 0.36, 16]} />
      </mesh>
      <mesh position={[side * 0.01, -0.19, 0.025]} material={materials.silver} castShadow>
        <boxGeometry args={[0.105, 0.28, 0.085]} />
      </mesh>
      <mesh position={[0, -0.32, 0.055]} material={materials.blueArmor} castShadow>
        <boxGeometry args={[0.08, 0.035, 0.03]} />
      </mesh>

      {/* Rodilla */}
      <group position={[0, -0.4, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={materials.gunmetal} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.085, 16]} />
        </mesh>
        <mesh position={[0, 0.01, 0.045]} material={materials.silver} castShadow>
          <boxGeometry args={[0.07, 0.075, 0.03]} />
        </mesh>

        {/* Espinilla / Pantorrilla */}
        <mesh position={[0, -0.22, 0]} material={materials.darkMetal} castShadow>
          <cylinderGeometry args={[0.052, 0.038, 0.38, 16]} />
        </mesh>
        <mesh position={[0, -0.21, 0.02]} material={materials.silver} castShadow>
          <boxGeometry args={[0.085, 0.3, 0.075]} />
        </mesh>
        <mesh position={[0, -0.08, 0.05]} material={materials.gold} castShadow>
          <boxGeometry args={[0.065, 0.025, 0.025]} />
        </mesh>

        {/* Tobillo y Pie */}
        <group position={[0, -0.43, 0]}>
          <mesh material={materials.gunmetal} castShadow>
            <sphereGeometry args={[0.038, 12, 12]} />
          </mesh>
          <mesh position={[0, -0.04, 0.035]} material={materials.silver} castShadow>
            <boxGeometry args={[0.09, 0.05, 0.18]} />
          </mesh>
          <mesh position={[0, -0.062, 0.035]} material={materials.darkMetal} castShadow>
            <boxGeometry args={[0.095, 0.018, 0.19]} />
          </mesh>
        </group>
      </group>
    </group>
  );
};
