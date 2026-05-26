interface Props {
  value: number;
  onChange: (v: number) => void;
}

export function ColorSlider({ value, onChange }: Props) {
  return (
    <div style={{ width: "100%" }}>
      <label style={{ fontSize: 18, color: "#5C3D1E" }}>색깔 바꾸기</label>
      <input
        type="range"
        min={0}
        max={360}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: "100%", height: 40 }}
      />
    </div>
  );
}
