import { CSSProperties } from "react";

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
  style?: CSSProperties;
  variant?: "default" | "subtle";
}

const ShinyText = ({
  text,
  disabled = false,
  speed = 3,
  className = "",
  style,
  variant = "default",
}: ShinyTextProps) => {
  const animationDuration = `${speed}s`;
  const baseClass = variant === "subtle" ? "shiny-text-subtle" : "shiny-text";

  return (
    <span
      className={`${baseClass} ${disabled ? "disabled" : ""} ${className}`}
      style={
        {
          ...style,
          "--shimmer-speed": animationDuration,
        } as CSSProperties
      }
    >
      {text}
    </span>
  );
};

export default ShinyText;
