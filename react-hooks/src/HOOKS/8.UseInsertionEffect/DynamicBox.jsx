import { useCSS } from "./useCSS";

export function DynamicBox() {
  // Injects styles BEFORE layout calculations happen
  useCSS(`
    .dynamic-box {
      background-color: #3b82f6;
      width: 100px;
      height: 100px;
      border-radius: 8px;
      transition: all 0.3s ease;
    }
  `);

  return (
    <div className="flex items-center justify-center bg-emerald-950 p-4">
      <div className="dynamic-box " />
    </div>
  );
}

