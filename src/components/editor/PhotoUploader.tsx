"use client";

import { useCallback, useRef } from "react";
import { useDropzone } from "react-dropzone";
import { useEditorStore } from "@/store/editor-store";
import { useFaceDetection } from "@/hooks/useFaceDetection";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";

export default function PhotoUploader() {
  const {
    uploadedImage,
    faceDetection,
    setUploadedImage,
    setFaceDetection,
    setCroppedFace,
    clearUpload,
    setStep,
  } = useEditorStore();

  const { detecting, error, detectFace, cropFace } = useFaceDetection();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const processImage = useCallback(
    async (file: File) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataUrl = e.target?.result as string;
        setUploadedImage(dataUrl, file);

        // Run face detection
        const detection = await detectFace(dataUrl);
        if (detection) {
          setFaceDetection(detection);
          const cropped = await cropFace(dataUrl, detection);
          setCroppedFace(cropped);
        }
      };
      reader.readAsDataURL(file);
    },
    [setUploadedImage, detectFace, setFaceDetection, cropFace, setCroppedFace]
  );

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        processImage(acceptedFiles[0]);
      }
    },
    [processImage]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg", ".webp"] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  });

  // Draw face detection overlay
  const drawOverlay = useCallback(() => {
    if (!canvasRef.current || !uploadedImage || !faceDetection) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d")!;
    const img = new Image();
    img.onload = () => {
      // Size canvas to display size
      const maxW = 500;
      const scale = Math.min(maxW / img.naturalWidth, 1);
      canvas.width = img.naturalWidth * scale;
      canvas.height = img.naturalHeight * scale;

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Draw face rectangle
      ctx.strokeStyle = "#8b5cf6";
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 4]);
      ctx.strokeRect(
        faceDetection.x * scale,
        faceDetection.y * scale,
        faceDetection.width * scale,
        faceDetection.height * scale
      );

      // Label
      ctx.fillStyle = "#8b5cf6";
      ctx.fillRect(
        faceDetection.x * scale,
        faceDetection.y * scale - 28,
        100,
        28
      );
      ctx.fillStyle = "#fff";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(
        "Face detected",
        faceDetection.x * scale + 6,
        faceDetection.y * scale - 9
      );
    };
    img.src = uploadedImage;
  }, [uploadedImage, faceDetection]);

  // Draw overlay when face is detected
  if (uploadedImage && faceDetection) {
    setTimeout(drawOverlay, 50);
  }

  if (uploadedImage) {
    return (
      <div className="flex flex-col items-center gap-6">
        <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-gray-200">
          <canvas ref={canvasRef} className="max-w-full" />
          {detecting && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="bg-white rounded-xl p-4 flex items-center gap-3">
                <Spinner size="sm" />
                <span className="font-medium">Detecting face...</span>
              </div>
            </div>
          )}
        </div>

        {error && (
          <p className="text-amber-600 text-sm bg-amber-50 px-4 py-2 rounded-lg">
            {error}
          </p>
        )}

        {faceDetection && (
          <p className="text-green-600 text-sm font-medium">
            Face detected! Ready to continue.
          </p>
        )}

        <div className="flex gap-3">
          <Button variant="ghost" onClick={clearUpload}>
            Choose Different Photo
          </Button>
          <Button
            onClick={() => setStep("template")}
            disabled={!faceDetection && !error}
          >
            Choose Template →
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        {...getRootProps()}
        className={`
          w-full max-w-lg p-12 border-3 border-dashed rounded-2xl text-center cursor-pointer
          transition-all duration-200
          ${
            isDragActive
              ? "border-primary bg-primary/5 scale-[1.02]"
              : "border-gray-300 hover:border-primary/50 hover:bg-gray-50"
          }
        `}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-primary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
              />
            </svg>
          </div>
          <div>
            <p className="text-lg font-semibold text-gray-900">
              {isDragActive
                ? "Drop your photo here!"
                : "Drag & drop a photo of your kid"}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              or click to browse &bull; PNG, JPG up to 10MB
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
