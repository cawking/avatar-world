import { useSettingsStore } from "../../stores/settingsStore";
import { BigButton } from "../common/BigButton";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function SettingsModal({ open, onClose }: Props) {
  const soundOn = useSettingsStore((s) => s.soundOn);
  const volume = useSettingsStore((s) => s.volume);
  const toggleSound = useSettingsStore((s) => s.toggleSound);
  const setVolume = useSettingsStore((s) => s.setVolume);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#FFF7E6",
          padding: 32,
          borderRadius: 24,
          minWidth: 400,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <h2 style={{ margin: 0, color: "#5C3D1E" }}>설정</h2>
        <BigButton
          variant={soundOn ? "primary" : "ghost"}
          onClick={toggleSound}
          width="100%"
        >
          {soundOn ? "🔊 소리 켜짐" : "🔇 소리 꺼짐"}
        </BigButton>
        <div>
          <label style={{ fontSize: 20, color: "#5C3D1E" }}>음량</label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            style={{ width: "100%", height: 40 }}
          />
        </div>
        <BigButton onClick={onClose} width="100%" silent={true}>닫기</BigButton>
      </div>
    </div>
  );
}
