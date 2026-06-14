import { useInsertionEffect } from "react";

// A mock CSS-in-JS hook
export function useCSS(styleRule) {
  useInsertionEffect(() => {
    const styleTag = document.createElement("style");
    styleTag.textContent = styleRule;
    document.head.appendChild(styleTag);

    return () => {
      document.head.removeChild(styleTag);
    };
  }, [styleRule]);
}
