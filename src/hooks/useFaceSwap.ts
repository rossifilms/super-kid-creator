"use client";

import { useState, useCallback, useRef } from "react";
import { useEditorStore } from "@/store/editor-store";

interface UseFaceSwapReturn {
  swapping: boolean;
  error: string | null;
  progress: string;
  startSwap: (sourceImage: string, sceneTemplateId: string) => Promise<void>;
}

const progressMessages = [
  "Starting face swap...",
  "Uploading your photo...",
  "Analyzing facial features...",
  "Matching face to scene...",
  "Blending and compositing...",
  "Adding finishing touches...",
  "Almost there...",
];

export function useFaceSwap(): UseFaceSwapReturn {
  const [swapping, setSwapping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState("");
  const { replicateKey, setFaceSwapResult, setFaceSwapStep } =
    useEditorStore();
  const abortRef = useRef(false);

  const startSwap = useCallback(
    async (sourceImage: string, sceneTemplateId: string) => {
      if (!replicateKey) {
        setError("Please enter your Replicate API key first.");
        return;
      }

      setSwapping(true);
      setError(null);
      setProgress(progressMessages[0]);
      abortRef.current = false;

      // Cycle through progress messages every 4s
      let msgIndex = 0;
      const progressInterval = setInterval(() => {
        msgIndex = Math.min(msgIndex + 1, progressMessages.length - 1);
        setProgress(progressMessages[msgIndex]);
      }, 4000);

      try {
        // Start the face swap
        const startRes = await fetch("/api/face-swap", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Replicate-Key": replicateKey,
          },
          body: JSON.stringify({ sourceImage, sceneTemplateId }),
        });

        const startData = await startRes.json();

        if (!startRes.ok) {
          throw new Error(startData.error || "Failed to start face swap");
        }

        const { predictionId } = startData;

        // Poll for result every 2 seconds
        const poll = async (): Promise<string> => {
          if (abortRef.current) throw new Error("Cancelled");

          const pollRes = await fetch(`/api/face-swap/${predictionId}`, {
            headers: { "X-Replicate-Key": replicateKey },
          });

          const pollData = await pollRes.json();

          if (!pollRes.ok) {
            throw new Error(pollData.error || "Failed to check status");
          }

          if (pollData.status === "succeeded") {
            return pollData.output;
          }

          if (pollData.status === "failed" || pollData.status === "canceled") {
            throw new Error(
              pollData.error || "Face swap failed. Please try again."
            );
          }

          // Still processing — wait 2s and poll again
          await new Promise((resolve) => setTimeout(resolve, 2000));
          return poll();
        };

        const resultUrl = await poll();
        clearInterval(progressInterval);

        setFaceSwapResult(resultUrl);
        setFaceSwapStep("result");
      } catch (err) {
        clearInterval(progressInterval);
        const message =
          err instanceof Error ? err.message : "An unexpected error occurred";
        if (message !== "Cancelled") {
          setError(message);
        }
      } finally {
        setSwapping(false);
        setProgress("");
      }
    },
    [replicateKey, setFaceSwapResult, setFaceSwapStep]
  );

  return { swapping, error, progress, startSwap };
}
