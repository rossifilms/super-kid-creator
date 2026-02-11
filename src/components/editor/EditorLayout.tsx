"use client";

import { useState } from "react";
import { useEditorStore } from "@/store/editor-store";
import StepWizard from "./StepWizard";
import PhotoUploader from "./PhotoUploader";
import dynamic from "next/dynamic";

const TemplateSelector = dynamic(() => import("./TemplateSelector"), {
  loading: () => <StepLoading label="Loading templates..." />,
});
const CustomizationPanel = dynamic(() => import("./CustomizationPanel"), {
  loading: () => <StepLoading label="Loading editor..." />,
});
const PreviewCard = dynamic(() => import("./PreviewCard"), {
  loading: () => <StepLoading label="Loading preview..." />,
});
const AIGenerator = dynamic(() => import("./AIGenerator"), {
  loading: () => <StepLoading label="Loading AI generator..." />,
});
const FaceSwapUploader = dynamic(() => import("./FaceSwapUploader"), {
  loading: () => <StepLoading label="Loading face swap..." />,
});
const FaceSwapSceneSelector = dynamic(
  () => import("./FaceSwapSceneSelector"),
  {
    loading: () => <StepLoading label="Loading scenes..." />,
  }
);
const FaceSwapPreview = dynamic(() => import("./FaceSwapPreview"), {
  loading: () => <StepLoading label="Loading preview..." />,
});

function StepLoading({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="flex items-center gap-3 text-gray-500">
        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        {label}
      </div>
    </div>
  );
}

type TabMode = "upload" | "ai" | "faceswap";

const stepTitles: Record<string, { title: string; subtitle: string }> = {
  upload: {
    title: "Upload a Photo",
    subtitle: "Choose your favorite photo of your kid",
  },
  template: {
    title: "Choose a Costume",
    subtitle: "Pick a superhero template for your little hero",
  },
  customize: {
    title: "Customize Your Hero",
    subtitle: "Position the face, add a hero name, and pick a background",
  },
  preview: {
    title: "Your Superhero is Ready!",
    subtitle: "Download, print, or share your creation",
  },
};

const faceSwapTitles: Record<string, { title: string; subtitle: string }> = {
  upload: {
    title: "Upload Face Photos",
    subtitle: "Upload 1-3 photos with clear, front-facing faces",
  },
  scene: {
    title: "Choose a Scene",
    subtitle: "Pick a superhero scene for the face swap",
  },
  processing: {
    title: "Creating Your Face Swap",
    subtitle: "AI is compositing your face into the scene...",
  },
  result: {
    title: "Your Face Swap is Ready!",
    subtitle: "Download, print, or share your creation",
  },
};

interface EditorLayoutProps {
  initialTab?: TabMode;
}

export default function EditorLayout({
  initialTab = "upload",
}: EditorLayoutProps) {
  const { currentStep, faceSwapMode, faceSwapStep, setFaceSwapMode } =
    useEditorStore();
  const [tabMode, setTabMode] = useState<TabMode>(initialTab);

  const isFaceSwap = tabMode === "faceswap";
  const isAI = tabMode === "ai";

  // Show tab toggle only on the upload step (or when in face swap mode)
  const showTabToggle =
    currentStep === "upload" || (isFaceSwap && faceSwapStep !== "processing");

  // Determine title/subtitle
  let title: string;
  let subtitle: string;
  if (isFaceSwap) {
    const info = faceSwapTitles[faceSwapStep];
    title = info.title;
    subtitle = info.subtitle;
  } else if (isAI) {
    title = "AI Hero Generator";
    subtitle = "Describe your superhero and let AI create a unique image";
  } else {
    const info = stepTitles[currentStep];
    title = info.title;
    subtitle = info.subtitle;
  }

  const handleTabChange = (mode: TabMode) => {
    setTabMode(mode);
    setFaceSwapMode(mode === "faceswap");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      {!isFaceSwap && <StepWizard />}

      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          {title}
        </h2>
        <p className="text-gray-500 mt-1">{subtitle}</p>
      </div>

      {/* Mode Toggle */}
      {showTabToggle && (
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => handleTabChange("upload")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                tabMode === "upload"
                  ? "bg-white text-primary shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Upload Photo
            </button>
            <button
              onClick={() => handleTabChange("ai")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                tabMode === "ai"
                  ? "bg-white text-primary shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              AI Generate
            </button>
            <button
              onClick={() => handleTabChange("faceswap")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                tabMode === "faceswap"
                  ? "bg-white text-primary shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Face Swap
            </button>
          </div>
        </div>
      )}

      <div className="min-h-[400px]">
        {/* Standard mode */}
        {tabMode === "upload" && currentStep === "upload" && <PhotoUploader />}
        {tabMode === "ai" && currentStep === "upload" && <AIGenerator />}
        {!isFaceSwap && currentStep === "template" && <TemplateSelector />}
        {!isFaceSwap && currentStep === "customize" && <CustomizationPanel />}
        {!isFaceSwap && currentStep === "preview" && <PreviewCard />}

        {/* Face swap mode */}
        {isFaceSwap && faceSwapStep === "upload" && <FaceSwapUploader />}
        {isFaceSwap && faceSwapStep === "scene" && <FaceSwapSceneSelector />}
        {isFaceSwap &&
          (faceSwapStep === "processing" || faceSwapStep === "result") && (
            <FaceSwapPreview />
          )}
      </div>
    </div>
  );
}
