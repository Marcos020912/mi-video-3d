import React from "react";
import { ThreeCanvas } from "@remotion/three";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Robot, RobotPose } from "./Robot";

export const RobotScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Entrada y levantamiento del brazo derecho para saludar
  const raiseProgress = spring({
    frame: frame - 8,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  const lowerProgress = spring({
    frame: frame - 115,
    fps,
    config: { damping: 16, stiffness: 80 },
  });

  const armUp = Math.max(0, raiseProgress - lowerProgress);

  // Oscilación del saludo (entre el frame 25 y 115)
  const waveEnvelope = interpolate(
    frame,
    [20, 32, 108, 120],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const waveOsc = Math.sin((frame - 25) * 0.28) * waveEnvelope;

  // Respiración y movimiento sutil del cuerpo
  const breathe = Math.sin(frame * 0.08) * 0.008;
  const bodyTurn = interpolate(frame, [0, 30], [-0.25, 0.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pose: RobotPose = {
    bodyY: -1.05 + breathe,
    bodyRotY: bodyTurn,
    torsoRotX: interpolate(armUp, [0, 1], [0.02, -0.04]),
    torsoRotZ: interpolate(armUp, [0, 1], [0, 0.05]) + waveOsc * 0.03,
    headRotX: interpolate(armUp, [0, 1], [0.04, -0.05]),
    headRotY: interpolate(armUp, [0, 1], [0.1, -0.04]),
    headRotZ: interpolate(armUp, [0, 1], [0, -0.08]) + waveOsc * 0.04,
    // Brazo derecho levantado y saludando
    rightShoulderRotX: interpolate(armUp, [0, 1], [0.08, -0.45]),
    rightShoulderRotZ: interpolate(armUp, [0, 1], [-0.14, -2.35]),
    rightElbowRotX: interpolate(armUp, [0, 1], [-0.22, -0.35]),
    rightElbowRotZ: waveOsc * 0.42,
    rightWristRotZ: waveOsc * 0.25,
    // Brazo izquierdo relajado
    leftShoulderRotX: 0.08 + breathe * 2,
    leftShoulderRotZ: 0.16,
    leftElbowRotX: -0.22,
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      <ThreeCanvas
        width={width}
        height={height}
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0.25, 2.75], fov: 38 }}
      >
        {/* Iluminación de estudio sin fondo */}
        <ambientLight intensity={0.75} />
        <directionalLight position={[3, 4, 4]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[-3, 2, 2]} intensity={1.1} color="#9ad4ff" />
        <directionalLight position={[0, 3, -4]} intensity={1.6} color="#ffd9a0" />
        <pointLight position={[0, 0.4, 1.5]} intensity={0.8} color="#4de1ff" />

        <Robot pose={pose} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
