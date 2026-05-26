import { useEffect, useState } from "react";
import { speak } from "../../lib/audio";
import { BigButton } from "../common/BigButton";

const STEPS = [
  { text: "안녕! 우리 친구를 만들어 볼까요?", emoji: "👋" },
  { text: "새 친구 만들기 버튼을 눌러요", emoji: "👆" },
  { text: "옷을 골라서 입혀보세요", emoji: "👕" },
];

interface Props {
  onDone: () => void;
}

export function Onboarding({ onDone }: Props) {
  // step -1 = tap-to-start (iOS audio gate). 첫 탭 후부터 TTS 작동.
  const [step, setStep] = useState(-1);
  const current = step >= 0 ? STEPS[step] : null;

  useEffect(() => {
    if (current) speak(current.text);
  }, [current]);

  const start = () => setStep(0);
  const next = () => {
    if (step >= STEPS.length - 1) onDone();
    else setStep(step + 1);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(255, 247, 230, 0.95)",
        zIndex: 200,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 32,
      }}
    >
      {step === -1 ? (
        <>
          <div style={{ fontSize: 140 }}>🌟</div>
          <div style={{ fontSize: 40, color: "#5C3D1E", textAlign: "center" }}>
            아바타 월드에 오신 걸 환영해요!
          </div>
          <BigButton onClick={start}>여기를 눌러봐 👆</BigButton>
        </>
      ) : current ? (
        <>
          <div style={{ fontSize: 120 }}>{current.emoji}</div>
          <div style={{ fontSize: 36, color: "#5C3D1E", textAlign: "center", maxWidth: 600 }}>
            {current.text}
          </div>
          <BigButton onClick={next}>다음 →</BigButton>
          <button
            onClick={onDone}
            style={{
              fontSize: 18,
              minHeight: 44,
              padding: "8px 16px",
              background: "none",
              border: "none",
              color: "#5C3D1E",
              cursor: "pointer",
              textDecoration: "underline",
            }}
          >
            건너뛰기
          </button>
        </>
      ) : null}
    </div>
  );
}
