"use client";

import { useCallback, useState } from "react";
import type { FaceDetection } from "@/store/editor-store";

interface UseFaceDetectionReturn {
  detecting: boolean;
  error: string | null;
  detectFace: (imageDataUrl: string) => Promise<FaceDetection | null>;
  cropFace: (
    imageDataUrl: string,
    detection: FaceDetection,
    padding?: number
  ) => Promise<string>;
}

export function useFaceDetection(): UseFaceDetectionReturn {
  const [detecting, setDetecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const detectFace = useCallback(
    async (imageDataUrl: string): Promise<FaceDetection | null> => {
      setDetecting(true);
      setError(null);

      try {
        // Try browser's native FaceDetector API (Chrome/Edge)
        if ("FaceDetector" in window) {
          const img = await loadImage(imageDataUrl);
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const detector = new (window as any).FaceDetector();
          const faces = await detector.detect(img);

          if (faces.length > 0) {
            const face = faces[0].boundingBox;
            setDetecting(false);
            return {
              x: Math.round(face.x),
              y: Math.round(face.y),
              width: Math.round(face.width),
              height: Math.round(face.height),
            };
          }
        }

        // Fallback: estimate face as center-top region of image
        const img = await loadImage(imageDataUrl);
        const w = img.naturalWidth;
        const h = img.naturalHeight;

        // Assume face is roughly in the center-top third
        const faceWidth = Math.round(w * 0.35);
        const faceHeight = Math.round(h * 0.35);
        const faceX = Math.round((w - faceWidth) / 2);
        const faceY = Math.round(h * 0.08);

        setDetecting(false);
        return {
          x: faceX,
          y: faceY,
          width: faceWidth,
          height: faceHeight,
        };
      } catch (err) {
        console.error("Face detection failed:", err);
        setError("Could not detect face. You can position it manually.");
        setDetecting(false);
        return null;
      }
    },
    []
  );

  const cropFace = useCallback(
    async (
      imageDataUrl: string,
      detection: FaceDetection,
      padding = 0.3
    ): Promise<string> => {
      const img = await loadImage(imageDataUrl);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d")!;

      // Add padding around face
      const padX = detection.width * padding;
      const padY = detection.height * padding;
      const cropX = Math.max(0, detection.x - padX);
      const cropY = Math.max(0, detection.y - padY);
      const cropW = Math.min(
        img.naturalWidth - cropX,
        detection.width + padX * 2
      );
      const cropH = Math.min(
        img.naturalHeight - cropY,
        detection.height + padY * 2
      );

      canvas.width = cropW;
      canvas.height = cropH;
      ctx.drawImage(img, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

      return canvas.toDataURL("image/png");
    },
    []
  );

  return { detecting, error, detectFace, cropFace };
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
