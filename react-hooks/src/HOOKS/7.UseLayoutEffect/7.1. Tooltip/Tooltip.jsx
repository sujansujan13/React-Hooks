import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const Tooltip = ({ text, targetRef }) => {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const tooltipRef = useRef(null);

  useLayoutEffect(() => {
    const updatePosition = () => {
      if (targetRef.current && tooltipRef.current) {
        const targetRect = targetRef.current.getBoundingClientRect();
        const tooltipRect = tooltipRef.current.getBoundingClientRect();

        // Calculation: Center horizontally, place 10px below
        const top = targetRect.bottom + window.scrollY + 10;
        const left =
          targetRect.left +
          window.scrollX +
          targetRect.width / 2 -
          tooltipRect.width / 2;

        setPosition({ top, left });
      }
    };

    updatePosition();

    // Professional touch: Re-calculate if user resizes window
    window.addEventListener("resize", updatePosition);
    return () => window.removeEventListener("resize", updatePosition);
  }, [targetRef]);

  // Using a Portal to ensure it's not clipped by parent containers
  return createPortal(
    <div
      ref={tooltipRef}
      style={{
        position: "absolute",
        top: `${position.top}px`,
        left: `${position.left}px`,
        pointerEvents: "none",
        backgroundColor: "#1f2937", // Tailwind gray-800
        color: "white",
        padding: "8px 12px",
        borderRadius: "6px",
        fontSize: "12px",
        whiteSpace: "nowrap",
        zIndex: 9999,
        pointerEvents: "none", // Prevents mouse flickering
      }}
    >
      {text}
      {/* Decorative Arrow */}
      <div
        style={{
          position: "absolute",
          top: "-5px",
          left: "50%",
          transform: "translateX(-50%)",
          borderLeft: "5px solid transparent",
          borderRight: "5px solid transparent",
          borderBottom: "5px solid #1f2937",
        }}
      />
    </div>,
    document.body,
  );
};

export default Tooltip;
