import { create } from "zustand";

interface HeroFlowState {
  // Face photos as base64 data URIs (persists across client-side navigation)
  facePhotos: {
    front: string | null;
    left: string | null;
    right: string | null;
  };
  setFacePhoto: (angle: "front" | "left" | "right", dataUrl: string) => void;

  // Hero options
  gender: string | null;
  age: string | null;
  hairColor: string | null;
  setOptions: (opts: { gender: string; age: string; hairColor: string }) => void;

  // Selected hero
  selectedHero: { id: string; name: string; image: string } | null;
  setSelectedHero: (hero: { id: string; name: string; image: string }) => void;

  // Replicate API key
  replicateKey: string;
  setReplicateKey: (key: string) => void;

  // Result
  resultImage: string | null;
  setResultImage: (url: string | null) => void;

  reset: () => void;
}

export const useHeroFlowStore = create<HeroFlowState>((set) => ({
  facePhotos: { front: null, left: null, right: null },
  setFacePhoto: (angle, dataUrl) =>
    set((state) => ({
      facePhotos: { ...state.facePhotos, [angle]: dataUrl },
    })),

  gender: null,
  age: null,
  hairColor: null,
  setOptions: ({ gender, age, hairColor }) => set({ gender, age, hairColor }),

  selectedHero: null,
  setSelectedHero: (hero) => set({ selectedHero: hero }),

  replicateKey:
    typeof window !== "undefined"
      ? localStorage.getItem("replicate-key") || ""
      : "",
  setReplicateKey: (key) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("replicate-key", key);
    }
    set({ replicateKey: key });
  },

  resultImage: null,
  setResultImage: (url) => set({ resultImage: url }),

  reset: () =>
    set({
      facePhotos: { front: null, left: null, right: null },
      gender: null,
      age: null,
      hairColor: null,
      selectedHero: null,
      resultImage: null,
    }),
}));
