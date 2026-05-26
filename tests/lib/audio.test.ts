import { beforeEach, describe, expect, it, vi } from "vitest";
import { _setAudioFactory, playSfx } from "../../src/lib/audio";
import { useSettingsStore } from "../../src/stores/settingsStore";

describe("audio.playSfx", () => {
  beforeEach(() => {
    useSettingsStore.setState({
      soundOn: true,
      volume: 0.8,
      parentMode: false,
      onboardingDone: false,
    });
  });

  it("does not play when sound is off", () => {
    useSettingsStore.setState({ soundOn: false });
    const play = vi.fn();
    _setAudioFactory(
      () =>
        ({
          play,
          volume: 0,
        }) as unknown as HTMLAudioElement,
    );
    playSfx("/x.mp3");
    expect(play).not.toHaveBeenCalled();
  });

  it("plays at current volume", () => {
    const a = { play: vi.fn().mockResolvedValue(undefined), volume: 0 };
    _setAudioFactory(() => a as unknown as HTMLAudioElement);
    playSfx("/x.mp3");
    expect(a.volume).toBe(0.8);
    expect(a.play).toHaveBeenCalled();
  });
});
