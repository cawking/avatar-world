import { useState } from "react";
import { CharacterEditor } from "./components/CharacterEditor";
import { CharacterPicker } from "./components/CharacterPicker";
import { Onboarding } from "./components/Onboarding";
import { type SceneId } from "./lib/assets";
import { useSettingsStore } from "./stores/settingsStore";
import { SceneRoom } from "./worlds/SceneRoom";

export type Screen =
  | { name: "picker" }
  | { name: "editor"; characterId: string }
  | { name: "room" };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: "picker" });
  const [sceneId, setSceneId] = useState<SceneId>("home");
  const onboardingDone = useSettingsStore((s) => s.onboardingDone);
  const setOnboardingDone = useSettingsStore((s) => s.setOnboardingDone);

  return (
    <>
      {!onboardingDone && <Onboarding onDone={() => setOnboardingDone(true)} />}
      {screen.name === "picker" && <CharacterPicker onNavigate={setScreen} />}
      {screen.name === "editor" && (
        <CharacterEditor characterId={screen.characterId} onNavigate={setScreen} />
      )}
      {screen.name === "room" && (
        <SceneRoom
          sceneId={sceneId}
          onNavigate={setScreen}
          onSceneChange={setSceneId}
        />
      )}
    </>
  );
}
