import { CHARACTER_BASES } from "../../lib/assets";

interface Props {
  selected: number;
  onChange: (id: number) => void;
}

export function BasePicker({ selected, onChange }: Props) {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      {CHARACTER_BASES.map((b) => (
        <button
          key={b.id}
          onClick={() => onChange(b.id)}
          style={{
            padding: 4,
            background: selected === b.id ? "#FFB74D" : "#FFF",
            border: "3px solid #5C3D1E",
            borderRadius: 12,
            cursor: "pointer",
          }}
        >
          <img src={b.src} width={60} height={120} alt={b.label} />
        </button>
      ))}
    </div>
  );
}
