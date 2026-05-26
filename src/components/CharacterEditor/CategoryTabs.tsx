import type { ClothesSlot } from "../../stores/charactersStore";

const TABS: { id: ClothesSlot; label: string }[] = [
  { id: "hair", label: "머리" },
  { id: "top", label: "상의" },
  { id: "bottom", label: "하의" },
  { id: "shoes", label: "신발" },
  { id: "hanbok", label: "한복" },
];

interface Props {
  active: ClothesSlot;
  onChange: (slot: ClothesSlot) => void;
}

export function CategoryTabs({ active, onChange }: Props) {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      {TABS.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          style={{
            flex: 1,
            minHeight: 60,
            fontSize: 20,
            fontWeight: 600,
            background: active === t.id ? "#FFB74D" : "#FFF",
            color: "#5C3D1E",
            border: "3px solid #5C3D1E",
            borderRadius: 12,
            cursor: "pointer",
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
