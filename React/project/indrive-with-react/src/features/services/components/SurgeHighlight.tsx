import { useState, type ReactNode } from "react";


interface SurgeHighlightProps {
  children: ReactNode; // anything written between the opening and closing tag
  className?: string; // "?" = optional
}


function SurgeHighlight({ children, className }: SurgeHighlightProps) {
  const [hovered, setHovered] = useState(false);


  return (
    <div
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: hovered ? "2px solid #375f1d" : "2px solid transparent",
        transform: hovered ? "scale(1.05)" : "scale(1)",
        transition: "0.3s ease",
      }}
    >
      {children}
    </div>
  );
}


export default SurgeHighlight;
