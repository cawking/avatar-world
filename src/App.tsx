import { useState } from "react";
import { CharacterEditor } from "./components/CharacterEditor";
import { CharacterPicker } from "./components/CharacterPicker";
import { Onboarding } from "./components/Onboarding";
import { useSettingsStore } from "./stores/settingsStore";
import { RoomScene } from "./worlds/home/RoomScene";

export type Screen =
  | { name: "picker" }
  | { name: "editor"; characterId: string }
  | { name: "room" };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: "picker" });
  const onboardingDone = useSettingsStore((s) => s.onboardingDone);
  const setOnboardingDone = useSettingsStore((s) => s.setOnboardingDone);

  return (
    <>
      {!onboardingDone && <Onboarding onDone={() => setOnboardingDone(true)} />}
      {screen.name === "picker" && <CharacterPicker onNavigate={setScreen} />}
      {screen.name === "editor" && (
        <CharacterEditor characterId={screen.characterId} onNavigate={setScreen} />
      )}
      {screen.name === "room" && <RoomScene onNavigate={setScreen} />}
    </>
  );
}
