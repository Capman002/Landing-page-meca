import { motion, useMotionTemplate } from "framer-motion";
import { useMousePosition } from "../hooks/useMousePosition";
import { colors } from "../styles/colors";

export const TechnicalGrid = () => {
  const { mouseX, mouseY } = useMousePosition();

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Base Grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Mouse Spotlight Effect - Green */}
      <motion.div
        className="absolute inset-0 opacity-10 hidden md:block"
        style={{
          background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, ${colors.primary.DEFAULT} / 0.15, transparent 80%)`,
        }}
      />
    </div>
  );
};
