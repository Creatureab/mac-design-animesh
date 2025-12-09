"use client";

import clsx from "clsx";
import useMacBookPro from "@/store";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import MacBookModel14 from "@/components/model/Macbook-14";
import MacBookModel16 from "@/components/model/Macbook-16";
import StudioLights from "@/components/three/StudioLights";
import ModelSwitcher from "@/components/three/ModelSwitcher";
import { px } from "framer-motion";
import { max } from "three/tsl";
import { useMediaQuery } from "react-responsive";

const ProductViewer = () => {
  const { color, scale, setColor, setScale } = useMacBookPro();

  const isMobile = useMediaQuery({ query: '(max-width: 1024px)' });

  return (
    <section
      id="product-viewer"
      className="container relative min-h-[93vh] mx-auto px-5 2xl:px-4 mt-40"
    >
      <h2 className="flextext-white font-semibold text-3xl lg:text-6xl">
        Take a closer look
      </h2>

      {/* Controls */}
      <div className="controls absolute z-50 bottom-40 lg:bottom-40 2xl:bottom-52 left-1/2 -translate-x-1/2">
        <div className="gap-4">
        <p className="text-center text-xs text-white px-2 py-5 mt-20 py-5 mt-20">
          MacBook Pro {scale === 0.06 ? '14"' : '16"'} —{" "}
          {color === "#adb5bd" ? "Silver" : "Space Black"}
        </p>
        </div>

        {/* Color + Size Controls */}
        <div className="flex-center gap-5 mt-5">
          {/* Colors */}
          <div className="flex-between bg-neutral-800 rounded-full px-6 py-3 gap-4">
            <button
              onClick={() => setColor('#adb5bd')}
              className={clsx(
                "w-6 h-6 rounded-full bg-neutral-300",
                color === "#adb5bd" && "ring-2 ring-white"
              )}
            />
            <button
              onClick={() => setColor('#2e2c2e')}
              className={clsx(
                "w-6 h-6 rounded-full bg-neutral-900",
                color === "#2e2c2e" && "ring-2 ring-white"
              )}
            />
          </div>

          {/* Sizes */}
          <div className="flex-between bg-neutral-800 rounded-full px-6 py-2.5 gap-2">
            <button
              onClick={() => setScale(0.06)}
              className={clsx(
                "px-4 py-1 rounded-full",
                scale === 0.06 ? "bg-white text-black" : "text-white"
              )}
            >
              14"
            </button>

            <button
              onClick={() => setScale(0.08)}
              className={clsx(
                "px-4 py-1 rounded-full",
                scale === 0.08 ? "bg-white text-black" : "text-white"
              )}
            >
              16"
            </button>
          </div>
        </div>
      </div>

      {/* 3D Canvas */}
      <Canvas
        className="!w-full !h-[80vh] lg:!h-dvh relative z-40"
        camera={{ position: [0, 2, 5], fov: 50, near: 0.1, far: 100 }}
      >
        <StudioLights />
        <ModelSwitcher scale={isMobile ? scale - 0.03 : scale} isMobile={isMobile} />
      </Canvas>
    </section>
  );
};

export default ProductViewer;
