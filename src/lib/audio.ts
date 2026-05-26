import { useSettingsStore } from "../stores/settingsStore";
import { SFX } from "./assets";

type AudioFactory = (src: string) => HTMLAudioElement;
let factory: AudioFactory = (src) => new Audio(src);

export function _setAudioFactory(f: AudioFactory): void {
  factory = f;
}

export function playSfx(src: string): void {
  const { soundOn, volume } = useSettingsStore.getState();
  if (!soundOn) return;
  const a = factory(src);
  a.volume = volume;
  void a.play().catch(() => {
    /* autoplay blocked until first user gesture, or empty mp3 placeholder */
  });
}

// Trigger voice list load (Safari/iOS load voices async)
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
}

export function speak(text: string, opts: { rate?: number; pitch?: number } = {}): void {
  const { soundOn, volume } = useSettingsStore.getState();
  if (!soundOn) return;
  if (!("speechSynthesis" in window)) return;
  const voices = window.speechSynthesis.getVoices();
  const hasKorean = voices.some((v) => v.lang.startsWith("ko"));
  // No Korean voice on this device → play bell instead of mispronounced English voice
  if (!hasKorean && voices.length > 0) {
    playSfx(SFX.bell);
    return;
  }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ko-KR";
  u.rate = opts.rate ?? 1;
  u.pitch = opts.pitch ?? 1.2;
  u.volume = volume;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}
