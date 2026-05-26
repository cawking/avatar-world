import { beforeEach, describe, expect, it } from "vitest";
import { useSettingsStore } from "../../src/stores/settingsStore";

describe("settingsStore", () => {
  beforeEach(() => {
    useSettingsStore.setState({
      soundOn: true,
      volume: 0.7,
      parentMode: false,
      onboardingDone: false,
    });
  });

  it("toggles sound", () => {
    useSettingsStore.getState().toggleSound();
    expect(useSettingsStore.getState().soundOn).toBe(false);
  });

  it("clamps volume to 0..1", () => {
    useSettingsStore.getState().setVolume(1.5);
    expect(useSettingsStore.getState().volume).toBe(1);
    useSettingsStore.getState().setVolume(-0.2);
    expect(useSettingsStore.getState().volume).toBe(0);
  });

  it("marks onboarding done", () => {
    useSettingsStore.getState().setOnboardingDone(true);
    expect(useSettingsStore.getState().onboardingDone).toBe(true);
  });
});
