"use client";
import React, { use } from "react";
import useMacbookStore from "../store";
import { Canvas } from "@react-three/fiber";
import { Box, OrbitControls } from "@react-three/drei";
import MacBookModel14 from "./models/Macbook-14";
import Studiolights from "./Studio-lights";
const ProductViewer = () => {
  const { color, scale, setScale, setColor } = useMacbookStore();
  return (
    <section id="product-viewer">
      <h2>Take a Closer Look.</h2>
      <p className="text-white text-4xl">Render Canvas</p>
      <div className="controls">
        <p className="info">
          MacbookPro 16 inch, 16GB RAM, 512GB SSD, in Silver / Space Black
        </p>
        <div className="w-full h-[80vh]  relative z-40">
          <Canvas
            camera={{ position: [0, 0, 5], fov: 50, near: 0.1, far: 100 }}
          >
            <Studiolights />

            <MacBookModel14
              color={color}
              scale={scale}
              position={[0, 0, 0.7]}
            />
            <OrbitControls enableZoom={false} />
          </Canvas>
        </div>
        <div className="flex-center gap-6 mt-8">
          {/* COLOR SELECTOR */}
          <div
            className="flex items-center gap-3 bg-neutral-800/80 backdrop-blur-md px-4 py-3 rounded-full shadow-inner"
            role="group"
            aria-label="Choose color"
          >
            <button
              onClick={() => setColor("#adb5bd")}
              className={`w-10 h-10 rounded-full bg-neutral-200 transition-all duration-300 hover:scale-110
    ${color === "#adb5bd" ? "ring-2 ring-white scale-110" : ""}
  `}
              aria-label="Silver"
            />

            <button
              onClick={() => setColor("#2e2c2e")}
              className={`w-10 h-10 rounded-full bg-neutral-900 transition-all duration-300 hover:scale-110
    ${color === "#2e2c2e" ? "ring-2 ring-white scale-110" : ""}
  `}
              aria-label="Space Black"
            />
          </div>{" "}
          {/* ✅ CLOSE COLOR SELECTOR */}
          {/* SIZE SELECTOR */}
          <div
            className="flex items-center gap-2 bg-neutral-800/80 backdrop-blur-md p-1 rounded-full"
            role="group"
            aria-label="Choose size"
          >
            {/* 14 inch */}
            <button
              onClick={() => setScale(0.08)}
              className={`px-5 py-2 text-sm rounded-full transition-all duration-300
      ${
        scale === 0.08
          ? "bg-white text-black font-medium"
          : "text-white opacity-70 hover:opacity-100"
      }
    `}
            >
              14″
            </button>

            {/* 16 inch */}
            <button
              onClick={() => setScale(0.1)}
              className={`px-5 py-2 text-sm rounded-full transition-all duration-300
      ${
        scale === 0.1
          ? "bg-white text-black font-medium"
          : "text-white opacity-70 hover:opacity-100"
      }
    `}
            >
              16″
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductViewer;
