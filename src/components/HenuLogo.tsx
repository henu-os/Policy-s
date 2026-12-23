import React from "react";

export function HenuLogo({ size = 32 }: { size?: number }) {
  return (
    <img
      src="/brand/henu.png"
      alt="HENU OS"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="shrink-0 rounded-lg object-contain bg-white p-0.5"
    />
  );
}
