import { create } from "zustand";
interface BearState {
  color: string;
  scale: number;
  setColor: (color: string) => void;
  setScale: (scale: number) => void;
  setTexture: (texture: string) => void;
  texture: string;
  reset: () => void;
}
export const useMacbookStore = create<BearState>()((set) => ({
  color: "#2e2c2e",
  setColor: (color: string) => set({ color }),
  scale: 0.08,
  setScale: (scale: number) => set({ scale }),
  texture: "/videos/feature-1.mp4",
  setTexture: (texture: string) => set({ texture }),
  reset: () =>
    set({ color: "#2e2e3e", scale: 0.08, texture: "/videos/feature-1.mp4" }),
}));
