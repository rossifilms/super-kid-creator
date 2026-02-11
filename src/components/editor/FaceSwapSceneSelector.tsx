"use client";

import { useEditorStore } from "@/store/editor-store";
import { useFaceSwap } from "@/hooks/useFaceSwap";
import { faceSwapScenes, type FaceSwapScene } from "@/lib/faceswap-scenes";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function FaceSwapSceneSelector() {
  const {
    selectedFaceSwapScene,
    setSelectedFaceSwapScene,
    setFaceSwapStep,
    uploadedPhotos,
    selectedPhotoIndex,
  } = useEditorStore();

  const { swapping, error, progress, startSwap } = useFaceSwap();

  const selectedPhoto = uploadedPhotos[selectedPhotoIndex];

  const handleCreateSwap = async () => {
    if (!selectedFaceSwapScene || !selectedPhoto) return;
    setFaceSwapStep("processing");
    await startSwap(selectedPhoto.dataUrl, selectedFaceSwapScene.id);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Selected face preview */}
      {selectedPhoto && (
        <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={selectedPhoto.dataUrl}
            alt="Selected face"
            className="w-12 h-12 rounded-full object-cover border-2 border-primary"
          />
          <div>
            <p className="text-sm font-medium text-gray-900">
              Your selected photo
            </p>
            <button
              onClick={() => setFaceSwapStep("upload")}
              className="text-xs text-primary hover:underline cursor-pointer"
            >
              Change photo
            </button>
          </div>
        </div>
      )}

      {/* Scene grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-3xl">
        {faceSwapScenes.map((scene: FaceSwapScene) => (
          <Card
            key={scene.id}
            selected={selectedFaceSwapScene?.id === scene.id}
            hoverable
            onClick={() => setSelectedFaceSwapScene(scene)}
            className="p-0"
          >
            <div
              className="aspect-square relative flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: scene.accentColor + "15" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={scene.thumbnailPath}
                alt={scene.name}
                className="w-full h-full object-cover"
              />
              {selectedFaceSwapScene?.id === scene.id && (
                <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
            </div>
            <div className="p-3">
              <p className="font-bold text-sm text-gray-900">{scene.name}</p>
              <p className="text-xs text-gray-500 mt-0.5">
                {scene.description}
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 w-full max-w-lg">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-3">
        <Button variant="ghost" onClick={() => setFaceSwapStep("upload")}>
          ← Back
        </Button>
        <Button
          onClick={handleCreateSwap}
          disabled={!selectedFaceSwapScene || swapping}
          loading={swapping}
          size="lg"
        >
          {swapping ? progress || "Processing..." : "Create Face Swap"}
        </Button>
      </div>
    </div>
  );
}
