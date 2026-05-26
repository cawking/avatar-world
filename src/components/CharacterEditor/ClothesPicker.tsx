import type { ClothesItem } from "../../lib/assets";

interface Props {
  items: ClothesItem[];
  selectedId: string | null;
  onPick: (id: string | null) => void;
}

export function ClothesPicker({ items, selectedId, onPick }: Props) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
        gap: 12,
        overflowY: "auto",
        padding: 8,
      }}
    >
      <button
        onClick={() => onPick(null)}
        style={{
          minHeight: 100,
          background: selectedId === null ? "#FFB74D" : "#FFF",
          border: "3px solid #5C3D1E",
          borderRadius: 12,
          fontSize: 18,
          cursor: "pointer",
        }}
      >
        없음
      </button>
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onPick(item.id)}
          style={{
            padding: 4,
            background: selectedId === item.id ? "#FFB74D" : "#FFF",
            border: "3px solid #5C3D1E",
            borderRadius: 12,
            cursor: "pointer",
          }}
        >
          <img src={item.src} width={80} height={80} alt={item.label} />
        </button>
      ))}
    </div>
  );
}
