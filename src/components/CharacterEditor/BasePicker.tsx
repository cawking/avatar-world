import { CHARACTER_BASES } from "../../lib/assets";

interface Props {
  selected: number;
  onChange: (id: number) => void;
}

export function BasePicker({ selected, onChange }: Props) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 8,
        width: "100%",
      }}
    >
      {CHARACTER_BASES.map((b) => (
        <button
          key={b.id}
          onClick={() => onChange(b.id)}
          title={b.label}
          style={{
            padding: 4,
            background: selected === b.id ? "#FFB74D" : "#FFF",
            border: "3px solid #5C3D1E",
            borderRadius: 12,
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
          }}
        >
          <img src={b.src} width={56} height={56} alt={b.label} />
          <span style={{ fontSize: 12, color: "#5C3D1E", fontWeight: 600 }}>
            {b.label}
          </span>
        </button>
      ))}
    </div>
  );
}
