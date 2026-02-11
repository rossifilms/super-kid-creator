"use client";

import { useCallback, useRef } from "react";
import { useDropzone } from "react-dropzone";
import { useEditorStore } from "@/store/editor-store";
import { useFaceDetection } from "@/hooks/useFaceDetection";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Spinner from "@/components/ui/Spinner";

export default function FaceSwapUploader() {
  const {
    uploadedPhotos,
    addUploadedPhoto,
    removeUploadedPhoto,
    selectedPhotoIndex,
    setSelectedPhotoIndex,
    replicateKey,
    setReplicateKey,
    setFaceSwapStep,
  } = useEditorStore();

  const { detecting, error: detectionError, detectFace } = useFaceDetection();
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

  const processImage = useCallback(
    async (file: File) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataUrl = e.target?.result as string;
        const detection = await detectFace(dataUrl);
        addUploadedPhoto({ dataUrl, file, faceDetection: detection });
      };
      reader.readAsDataURL(file);
    },
    [detectFace, addUploadedPhoto]
  );

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const remaining = 3 - uploadedPhotos.length;
      const filesToProcess = acceptedFiles.slice(0, remaining);
      filesToProcess.forEach((file) => processImage(file));
    },
    [processImage, uploadedPhotos.length]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg", ".webp"] },
    maxFiles: 3,
    maxSize: 10 * 1024 * 1024,
    disabled: uploadedPhotos.length >= 3,
  });

  // Draw face detection overlay on a canvas
  const drawOverlay = useCallback(
    (index: number) => {
      const photo = uploadedPhotos[index];
      const canvas = canvasRefs.current[index];
      if (!canvas || !photo) return;

      const ctx = canvas.getContext("2d")!;
      const img = new Image();
      img.onload = () => {
        const maxW = 200;
        const scale = Math.min(maxW / img.naturalWidth, 1);
        canvas.width = img.naturalWidth * scale;
        canvas.height = img.naturalHeight * scale;

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        if (photo.faceDetection) {
          ctx.strokeStyle = "#8b5cf6";
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 3]);
          ctx.strokeRect(
            photo.faceDetection.x * scale,
            photo.faceDetection.y * scale,
            photo.faceDetection.width * scale,
            photo.faceDetection.height * scale
          );
        }
      };
      img.src = photo.dataUrl;
    },
    [uploadedPhotos]
  );

  // Draw overlays when photos change
  if (uploadedPhotos.length > 0) {
    setTimeout(() => {
      uploadedPhotos.forEach((_, i) => drawOverlay(i));
    }, 50);
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      {/* API Key */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <p className="text-sm text-amber-800 mb-3 font-medium">
          Face swap requires your own Replicate API key. Your key is stored
          locally and never saved on our servers.
        </p>
        <Input
          label="Replicate API Key"
          type="password"
          placeholder="r8_..."
          value={replicateKey}
          onChange={(e) => setReplicateKey(e.target.value)}
        />
      </div>

      {/* Dropzone */}
      {uploadedPhotos.length < 3 && (
        <div
          {...getRootProps()}
          className={`
            w-full p-8 border-3 border-dashed rounded-2xl text-center cursor-pointer
            transition-all duration-200
            ${
              isDragActive
                ? "border-primary bg-primary/5 scale-[1.02]"
                : "border-gray-300 hover:border-primary/50 hover:bg-gray-50"
            }
          `}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <svg
                className="w-6 h-6 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                />
              </svg>
            </div>
            <div>
              <p className="text-base font-semibold text-gray-900">
                {isDragActive
                  ? "Drop your photos here!"
                  : "Upload face photos (up to 3)"}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Drag & drop or click to browse &bull; Clear, front-facing photos
                work best
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Detecting indicator */}
      {detecting && (
        <div className="flex items-center justify-center gap-3 py-4">
          <Spinner size="sm" />
          <span className="text-gray-500 font-medium">Detecting face...</span>
        </div>
      )}

      {/* Detection error */}
      {detectionError && (
        <p className="text-amber-600 text-sm bg-amber-50 px-4 py-2 rounded-lg">
          {detectionError}
        </p>
      )}

      {/* Uploaded photos grid */}
      {uploadedPhotos.length > 0 && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-3">
            Select the photo to use for face swap:
          </p>
          <div className="grid grid-cols-3 gap-3">
            {uploadedPhotos.map((photo, index) => (
              <div
                key={index}
                onClick={() => setSelectedPhotoIndex(index)}
                className={`
                  relative rounded-xl overflow-hidden border-3 cursor-pointer transition-all
                  ${
                    selectedPhotoIndex === index
                      ? "border-primary shadow-lg ring-2 ring-primary/20"
                      : "border-gray-200 hover:border-primary/50"
                  }
                `}
              >
                <canvas
                  ref={(el) => {
                    canvasRefs.current[index] = el;
                  }}
                  className="w-full"
                />
                {/* Selected checkmark */}
                {selectedPhotoIndex === index && (
                  <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center">
                    <svg
                      className="w-3.5 h-3.5"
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
                {/* Face detection badge */}
                {photo.faceDetection && (
                  <div className="absolute bottom-1 left-1 bg-green-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-medium">
                    Face found
                  </div>
                )}
                {/* Remove button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeUploadedPhoto(index);
                  }}
                  className="absolute top-2 left-2 w-6 h-6 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors cursor-pointer"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Next button */}
      <div className="flex justify-center">
        <Button
          onClick={() => setFaceSwapStep("scene")}
          disabled={
            uploadedPhotos.length === 0 ||
            !replicateKey ||
            !uploadedPhotos[selectedPhotoIndex]?.faceDetection
          }
          size="lg"
        >
          Choose Scene →
        </Button>
      </div>
    </div>
  );
}
