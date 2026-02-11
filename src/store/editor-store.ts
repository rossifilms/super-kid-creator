import { create } from "zustand";
import type { TemplateConfig, BackgroundConfig } from "@/lib/templates";
import type { FaceSwapScene } from "@/lib/faceswap-scenes";

export type EditorStep = "upload" | "template" | "customize" | "preview";
export type FaceSwapStep = "upload" | "scene" | "processing" | "result";

export interface UploadedPhoto {
  dataUrl: string;
  file: File;
  faceDetection: FaceDetection | null;
}

export interface FaceDetection {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface FacePosition {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  angle: number;
}

export interface EditorState {
  // Step wizard
  currentStep: EditorStep;
  setStep: (step: EditorStep) => void;

  // Photo upload
  uploadedImage: string | null;
  uploadedFile: File | null;
  faceDetection: FaceDetection | null;
  croppedFace: string | null;
  setUploadedImage: (dataUrl: string, file: File) => void;
  setFaceDetection: (detection: FaceDetection | null) => void;
  setCroppedFace: (dataUrl: string | null) => void;
  clearUpload: () => void;

  // Template
  selectedTemplate: TemplateConfig | null;
  setSelectedTemplate: (template: TemplateConfig) => void;

  // Face position on canvas
  facePosition: FacePosition;
  setFacePosition: (pos: Partial<FacePosition>) => void;

  // Customization
  heroName: string;
  setHeroName: (name: string) => void;
  selectedFont: string;
  setSelectedFont: (fontId: string) => void;
  textColor: string;
  setTextColor: (color: string) => void;
  selectedBackground: string;
  setSelectedBackground: (bgId: string) => void;

  // AI mode
  aiMode: boolean;
  setAiMode: (enabled: boolean) => void;
  aiGeneratedImage: string | null;
  setAiGeneratedImage: (url: string | null) => void;
  openaiKey: string;
  setOpenaiKey: (key: string) => void;

  // Export
  exportDataUrl: string | null;
  setExportDataUrl: (url: string | null) => void;

  // Face swap mode
  faceSwapMode: boolean;
  setFaceSwapMode: (enabled: boolean) => void;
  faceSwapStep: FaceSwapStep;
  setFaceSwapStep: (step: FaceSwapStep) => void;
  uploadedPhotos: UploadedPhoto[];
  addUploadedPhoto: (photo: UploadedPhoto) => void;
  removeUploadedPhoto: (index: number) => void;
  clearUploadedPhotos: () => void;
  selectedPhotoIndex: number;
  setSelectedPhotoIndex: (index: number) => void;
  selectedFaceSwapScene: FaceSwapScene | null;
  setSelectedFaceSwapScene: (scene: FaceSwapScene | null) => void;
  faceSwapResult: string | null;
  setFaceSwapResult: (url: string | null) => void;
  replicateKey: string;
  setReplicateKey: (key: string) => void;

  // Reset
  reset: () => void;
}

const initialFacePosition: FacePosition = {
  x: 412,
  y: 120,
  scaleX: 1,
  scaleY: 1,
  angle: 0,
};

export const useEditorStore = create<EditorState>((set) => ({
  currentStep: "upload",
  setStep: (step) => set({ currentStep: step }),

  uploadedImage: null,
  uploadedFile: null,
  faceDetection: null,
  croppedFace: null,
  setUploadedImage: (dataUrl, file) =>
    set({ uploadedImage: dataUrl, uploadedFile: file }),
  setFaceDetection: (detection) => set({ faceDetection: detection }),
  setCroppedFace: (dataUrl) => set({ croppedFace: dataUrl }),
  clearUpload: () =>
    set({
      uploadedImage: null,
      uploadedFile: null,
      faceDetection: null,
      croppedFace: null,
    }),

  selectedTemplate: null,
  setSelectedTemplate: (template) => set({ selectedTemplate: template }),

  facePosition: initialFacePosition,
  setFacePosition: (pos) =>
    set((state) => ({
      facePosition: { ...state.facePosition, ...pos },
    })),

  heroName: "",
  setHeroName: (name) => set({ heroName: name }),
  selectedFont: "impact",
  setSelectedFont: (fontId) => set({ selectedFont: fontId }),
  textColor: "#ffffff",
  setTextColor: (color) => set({ textColor: color }),
  selectedBackground: "city",
  setSelectedBackground: (bgId) => set({ selectedBackground: bgId }),

  aiMode: false,
  setAiMode: (enabled) => set({ aiMode: enabled }),
  aiGeneratedImage: null,
  setAiGeneratedImage: (url) => set({ aiGeneratedImage: url }),
  openaiKey:
    typeof window !== "undefined"
      ? localStorage.getItem("openai-key") || ""
      : "",
  setOpenaiKey: (key) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("openai-key", key);
    }
    set({ openaiKey: key });
  },

  exportDataUrl: null,
  setExportDataUrl: (url) => set({ exportDataUrl: url }),

  // Face swap mode
  faceSwapMode: false,
  setFaceSwapMode: (enabled) => set({ faceSwapMode: enabled }),
  faceSwapStep: "upload",
  setFaceSwapStep: (step) => set({ faceSwapStep: step }),
  uploadedPhotos: [],
  addUploadedPhoto: (photo) =>
    set((state) => ({
      uploadedPhotos: [...state.uploadedPhotos, photo].slice(0, 3),
    })),
  removeUploadedPhoto: (index) =>
    set((state) => ({
      uploadedPhotos: state.uploadedPhotos.filter((_, i) => i !== index),
      selectedPhotoIndex:
        state.selectedPhotoIndex >= state.uploadedPhotos.length - 1
          ? Math.max(0, state.uploadedPhotos.length - 2)
          : state.selectedPhotoIndex,
    })),
  clearUploadedPhotos: () =>
    set({ uploadedPhotos: [], selectedPhotoIndex: 0 }),
  selectedPhotoIndex: 0,
  setSelectedPhotoIndex: (index) => set({ selectedPhotoIndex: index }),
  selectedFaceSwapScene: null,
  setSelectedFaceSwapScene: (scene) =>
    set({ selectedFaceSwapScene: scene }),
  faceSwapResult: null,
  setFaceSwapResult: (url) => set({ faceSwapResult: url }),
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

  reset: () =>
    set({
      currentStep: "upload",
      uploadedImage: null,
      uploadedFile: null,
      faceDetection: null,
      croppedFace: null,
      selectedTemplate: null,
      facePosition: initialFacePosition,
      heroName: "",
      selectedFont: "impact",
      textColor: "#ffffff",
      selectedBackground: "city",
      aiMode: false,
      aiGeneratedImage: null,
      exportDataUrl: null,
      faceSwapMode: false,
      faceSwapStep: "upload",
      uploadedPhotos: [],
      selectedPhotoIndex: 0,
      selectedFaceSwapScene: null,
      faceSwapResult: null,
    }),
}));
