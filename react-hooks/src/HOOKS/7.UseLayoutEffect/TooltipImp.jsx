import { useRef, useState } from "react";
import Tooltip from "./7.1. Tooltip/Tooltip";

function TooltipImp() {
  const [showTooltip, setShowTooltip] = useState(false);
  const buttonRef = useRef(null);

  return (
    <div
      className="bg-taupe-600"
      style={{
        paddingBottom: "50px",
        paddingTop: "10px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <button
        ref={buttonRef}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        style={{
          padding: "12px 24px",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Hover over me!
      </button>
      {showTooltip && (
        <Tooltip
          text="This position was calculated before paint!"
          targetRef={buttonRef}
        />
      )}
    </div>
  );
}

export default TooltipImp;
