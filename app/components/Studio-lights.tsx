import React from "react";
import { Environment, Lightformer } from "@react-three/drei";

const Studiolights = () => {
  return (
    <group name="lights">
      {/* ENVIRONMENT LIGHTS */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={6}
          position={[-10, 5, -5]}
          scale={10}
          rotation-y={Math.PI / 2}
        />
        <Lightformer
          form="rect"
          intensity={6}
          position={[10, 0, 1]}
          scale={10}
          rotation-y={Math.PI / 2}
        />
      </Environment>

      {/* REAL LIGHT (outside) */}
      {/* KEY LIGHT (main light) */}
      <spotLight
        position={[5, 8, 5]}
        angle={0.35}
        intensity={8}
        penumbra={0.6}
        castShadow
      />

      {/* FILL LIGHT (soft front light) */}
      <spotLight
        position={[-4, 3, 6]}
        angle={0.5}
        intensity={2}
        penumbra={1}
        color="#ffffff"
      />

      {/* RIM LIGHT (edge highlight 🔥) */}
      <spotLight
        position={[0, 6, -8]}
        angle={0.4}
        intensity={6}
        penumbra={0.7}
        color="#ffffff"
      />

      {/* SUBTLE AMBIENT */}
      <ambientLight intensity={0.25} />
    </group>
  );
};

export default Studiolights;
