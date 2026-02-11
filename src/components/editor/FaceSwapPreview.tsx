"use client";

import { useState } from "react";
import { useEditorStore } from "@/store/editor-store";
import { useExportCanvas } from "@/hooks/useExportCanvas";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Spinner from "@/components/ui/Spinner";

export default function FaceSwapPreview() {
  const {
    faceSwapStep,
    faceSwapResult,
    setFaceSwapResult,
    setFaceSwapStep,
    heroName,
    setHeroName,
    setExportDataUrl,
    clearUploadedPhotos,
    setSelectedFaceSwapScene,
  } = useEditorStore();

  const { downloadPNG, downloadPDF, printImage } = useExportCanvas();
  const [imageLoaded, setImageLoaded] = useState(false);

  // Processing state
  if (faceSwapStep === "processing" && !faceSwapResult) {
    return (
      <div className="flex flex-col items-center gap-6 py-16">
        <Spinner size="lg" />
        <div className="text-center">
          <p className="text-lg font-semibold text-gray-900">
            Creating your face swap...
          </p>
          <p className="text-gray-500 mt-2">
            This typically takes 20-30 seconds. Please don&apos;t close this page.
          </p>
        </div>
        <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full animate-pulse" style={{ width: "60%" }} />
        </div>
      </div>
    );
  }

  // Set exportDataUrl for the export hooks to use
  if (faceSwapResult && !imageLoaded) {
    // Convert remote URL to exportDataUrl when image loads
  }

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    // Draw to canvas to get a data URL for export
    const img = e.currentTarget;
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(img, 0, 0);
    try {
      const dataUrl = canvas.toDataURL("image/png");
      setExportDataUrl(dataUrl);
    } catch {
      // CORS may block toDataURL — use original URL as fallback
      setExportDataUrl(faceSwapResult);
    }
    setImageLoaded(true);
  };

  const handleTryDifferentScene = () => {
    setFaceSwapResult(null);
    setFaceSwapStep("scene");
    setExportDataUrl(null);
    setImageLoaded(false);
  };

  const handleUploadNewPhotos = () => {
    setFaceSwapResult(null);
    clearUploadedPhotos();
    setSelectedFaceSwapScene(null);
    setFaceSwapStep("upload");
    setExportDataUrl(null);
    setImageLoaded(false);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Result Image */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-gray-200 max-w-lg w-full">
        {faceSwapResult && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={faceSwapResult}
            alt={`${heroName || "Superhero"} Face Swap`}
            className="w-full h-auto"
            crossOrigin="anonymous"
            onLoad={handleImageLoad}
          />
        )}
        {heroName && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
            <p className="text-white text-2xl font-bold text-center">
              {heroName}
            </p>
          </div>
        )}
      </div>

      {/* Hero name input */}
      <div className="w-full max-w-sm">
        <Input
          label="Add a Hero Name (optional)"
          placeholder="Super Kid"
          value={heroName}
          onChange={(e) => setHeroName(e.target.value.slice(0, 24))}
        />
      </div>

      {/* Export Buttons */}
      <div className="flex flex-wrap gap-3 justify-center">
        <Button onClick={downloadPNG} size="lg" disabled={!imageLoaded}>
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
            />
          </svg>
          Download PNG
        </Button>
        <Button
          onClick={downloadPDF}
          variant="secondary"
          size="lg"
          disabled={!imageLoaded}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
            />
          </svg>
          Save as PDF
        </Button>
        <Button
          onClick={printImage}
          variant="outline"
          size="lg"
          disabled={!imageLoaded}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18.75 12h.008v.008h-.008V12zm-2.25 0h.008v.008H16.5V12z"
            />
          </svg>
          Print
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex gap-3">
        <Button variant="ghost" onClick={handleTryDifferentScene}>
          Try Different Scene
        </Button>
        <Button variant="ghost" onClick={handleUploadNewPhotos}>
          Upload New Photos
        </Button>
      </div>
    </div>
  );
}
