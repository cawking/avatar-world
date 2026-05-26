import type { PropsWithChildren } from "react";
import { SFX } from "../../lib/assets";
import { playSfx } from "../../lib/audio";

interface Props {
  onClick?: () => void;
  variant?: "primary" | "ghost" | "danger";
  disabled?: boolean;
  width?: number | string;
  silent?: boolean;
}

export function BigButton({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  width,
  silent = false,
}: PropsWithChildren<Props>) {
  const bg =
    variant === "primary" ? "#FFB74D" : variant === "danger" ? "#EF5350" : "#FFF";
  return (
    <button
      onClick={() => {
        if (disabled) return;
        if (!silent) playSfx(SFX.bell);
        onClick?.();
      }}
      disabled={disabled}
      style={{
        minWidth: 80,
        minHeight: 80,
        width,
        padding: "16px 24px",
        fontSize: 22,
        fontWeight: 600,
        background: bg,
        color: variant === "ghost" ? "#5C3D1E" : "#FFF",
        border: "3px solid #5C3D1E",
        borderRadius: 16,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        boxShadow: "0 4px 0 #5C3D1E",
        touchAction: "manipulation",
      }}
    >
      {children}
    </button>
  );
}
