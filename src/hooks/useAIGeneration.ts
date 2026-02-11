"use client";

import { useState, useCallback } from "react";
import { useEditorStore } from "@/store/editor-store";

interface UseAIGenerationReturn {
  generating: boolean;
  error: string | null;
  generate: (prompt: string, style: string) => Promise<void>;
}

export function useAIGeneration(): UseAIGenerationReturn {
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { openaiKey, setAiGeneratedImage } = useEditorStore();

  const generate = useCallback(
    async (prompt: string, style: string) => {
      if (!openaiKey) {
        setError("Please enter your OpenAI API key first.");
        return;
      }

      setGenerating(true);
      setError(null);

      try {
        const response = await fetch("/api/generate-image", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-OpenAI-Key": openaiKey,
          },
          body: JSON.stringify({ prompt, style }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to generate image");
        }

        setAiGeneratedImage(data.imageUrl);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "An unexpected error occurred";
        setError(message);
      } finally {
        setGenerating(false);
      }
    },
    [openaiKey, setAiGeneratedImage]
  );

  return { generating, error, generate };
}
