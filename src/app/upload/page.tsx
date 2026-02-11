"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useHeroFlowStore } from "@/store/hero-flow-store";

const angles = [
  { id: "front", label: "Front View", description: "Look straight at the camera" },
  { id: "left", label: "Left Side", description: "Turn your head to the right" },
  { id: "right", label: "Right Side", description: "Turn your head to the left" },
] as const;

type AngleId = (typeof angles)[number]["id"];

export default function UploadPage() {
  const router = useRouter();
  const { facePhotos, setFacePhoto } = useHeroFlowStore();
  // Local preview URLs (lightweight, for display only)
  const [previews, setPreviews] = useState<Record<AngleId, string | null>>({
    front: null,
    left: null,
    right: null,
  });

  const handleFileChange = useCallback(
    (angleId: AngleId, file: File) => {
      // Set preview immediately with object URL
      const objectUrl = URL.createObjectURL(file);
      setPreviews((prev) => ({ ...prev, [angleId]: objectUrl }));

      // Convert to base64 in background for API use
      const reader = new FileReader();
      reader.onloadend = () => {
        setFacePhoto(angleId, reader.result as string);
      };
      reader.readAsDataURL(file);
    },
    [setFacePhoto]
  );

  const handleDrop = useCallback(
    (angleId: AngleId, e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        handleFileChange(angleId, file);
      }
    },
    [handleFileChange]
  );

  const allUploaded =
    facePhotos.front && facePhotos.left && facePhotos.right;

  const handleNext = () => {
    router.push("/options");
  };

  return (
    <div className="min-h-screen bg-surface-dark text-white">
      {/* Progress Bar */}
      <div className="w-full bg-white/5">
        <div className="h-1 bg-gradient-to-r from-primary to-primary-light w-1/3 transition-all" />
      </div>

      {/* Header */}
      <div className="max-w-3xl mx-auto px-6 pt-10 pb-6">
        <button
          onClick={() => router.back()}
          className="text-white/40 hover:text-white/70 transition-colors text-sm flex items-center gap-1 mb-8"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back
        </button>

        <p className="text-primary-light text-sm font-semibold tracking-wide uppercase mb-2">
          Step 1 of 3
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">
          Upload Your Photos
        </h1>
        <p className="text-white/40 text-lg">
          We need 3 angles of your face to create the perfect superhero.
        </p>
      </div>

      {/* Upload Grid */}
      <div className="max-w-3xl mx-auto px-6 pb-10">
        <div className="grid sm:grid-cols-3 gap-5">
          {angles.map((angle) => {
            const preview = previews[angle.id];
            return (
              <label
                key={angle.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(angle.id, e)}
                className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-all cursor-pointer min-h-[240px] ${
                  preview
                    ? "border-primary bg-primary/5"
                    : "border-white/10 hover:border-white/30 bg-white/[0.02] hover:bg-white/[0.04]"
                }`}
              >
                <input
                  type="file"
                  accept="image/*"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileChange(angle.id, file);
                  }}
                />

                {preview ? (
                  <div className="relative w-full h-full min-h-[240px] rounded-2xl overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={preview}
                      alt={angle.label}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                      <p className="text-white font-semibold text-sm">{angle.label}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3 p-6">
                    <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center">
                      <svg className="w-7 h-7 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                      </svg>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-white/80">{angle.label}</p>
                      <p className="text-xs text-white/30 mt-1">{angle.description}</p>
                    </div>
                    <p className="text-xs text-white/20">Tap or drag to upload</p>
                  </div>
                )}
              </label>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="max-w-3xl mx-auto px-6 pb-12">
        <button
          onClick={handleNext}
          disabled={!allUploaded}
          className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${
            allUploaded
              ? "bg-gradient-to-r from-primary to-primary-light text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5"
              : "bg-white/5 text-white/20 cursor-not-allowed"
          }`}
        >
          Next: Customize Options
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </button>
        {!allUploaded && (
          <p className="text-center text-white/20 text-sm mt-3">
            Upload all 3 photos to continue
          </p>
        )}
      </div>
    </div>
  );
}
