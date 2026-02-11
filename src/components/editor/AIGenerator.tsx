"use client";

import { useState } from "react";
import { useEditorStore } from "@/store/editor-store";
import { useAIGeneration } from "@/hooks/useAIGeneration";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Spinner from "@/components/ui/Spinner";

const styles = [
  { id: "cartoon", name: "Cartoon", emoji: "🎨" },
  { id: "comic", name: "Comic Book", emoji: "💥" },
  { id: "anime", name: "Anime", emoji: "⭐" },
  { id: "realistic", name: "Realistic", emoji: "📸" },
  { id: "watercolor", name: "Watercolor", emoji: "🖌️" },
];

const promptSuggestions = [
  "A brave kid hero with a lightning cape flying over a city",
  "A young space explorer with a glowing helmet on an alien planet",
  "A kid ninja with magical shadow powers in a bamboo forest",
  "A young wizard casting colorful spells in a crystal tower",
  "A kid with ocean powers riding a wave with dolphins",
  "A young inventor in a glowing mech suit saving the day",
];

export default function AIGenerator() {
  const {
    openaiKey,
    setOpenaiKey,
    aiGeneratedImage,
    setAiGeneratedImage,
    setAiMode,
    setStep,
  } = useEditorStore();

  const { generating, error, generate } = useAIGeneration();
  const [prompt, setPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("cartoon");

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    await generate(prompt.trim(), selectedStyle);
  };

  const handleUseImage = () => {
    setAiMode(true);
    setStep("preview");
  };

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      {/* API Key */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <p className="text-sm text-amber-800 mb-3 font-medium">
          AI generation requires your own OpenAI API key. Your key is stored
          locally and never saved on our servers.
        </p>
        <Input
          label="OpenAI API Key"
          type="password"
          placeholder="sk-..."
          value={openaiKey}
          onChange={(e) => setOpenaiKey(e.target.value)}
        />
      </div>

      {/* Prompt */}
      <div>
        <label className="text-sm font-medium text-gray-700 block mb-2">
          Describe your superhero
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="A brave kid hero with a lightning cape flying over a city..."
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all text-base resize-none"
          rows={3}
          maxLength={500}
        />
        <p className="text-xs text-gray-400 mt-1">
          {prompt.length}/500 characters
        </p>
      </div>

      {/* Suggestions */}
      <div>
        <p className="text-xs text-gray-500 mb-2">Try one of these:</p>
        <div className="flex flex-wrap gap-2">
          {promptSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setPrompt(suggestion)}
              className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-primary/10 hover:text-primary rounded-full transition-colors cursor-pointer"
            >
              {suggestion.slice(0, 40)}...
            </button>
          ))}
        </div>
      </div>

      {/* Style Selector */}
      <div>
        <label className="text-sm font-medium text-gray-700 block mb-2">
          Art Style
        </label>
        <div className="flex flex-wrap gap-2">
          {styles.map((style) => (
            <button
              key={style.id}
              onClick={() => setSelectedStyle(style.id)}
              className={`
                px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer
                ${
                  selectedStyle === style.id
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-gray-200 hover:border-gray-300"
                }
              `}
            >
              {style.emoji} {style.name}
            </button>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <Button
        onClick={handleGenerate}
        disabled={!openaiKey || !prompt.trim() || generating}
        loading={generating}
        size="lg"
        className="w-full"
      >
        {generating ? "Generating..." : "Generate Superhero Image"}
      </Button>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Loading */}
      {generating && (
        <div className="flex flex-col items-center gap-4 py-8">
          <Spinner size="lg" />
          <p className="text-gray-500">
            Creating your unique superhero... This may take 15-30 seconds.
          </p>
        </div>
      )}

      {/* Result */}
      {aiGeneratedImage && !generating && (
        <div className="flex flex-col items-center gap-4">
          <div className="rounded-2xl overflow-hidden shadow-xl border-2 border-gray-200 max-w-md w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={aiGeneratedImage}
              alt="AI Generated Superhero"
              className="w-full h-auto"
            />
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setAiGeneratedImage(null)}>
              Generate Another
            </Button>
            <Button onClick={handleUseImage}>
              Use This Image →
            </Button>
          </div>
        </div>
      )}

      {/* Back */}
      <div className="text-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setStep("upload")}
        >
          ← Back to Photo Upload
        </Button>
      </div>
    </div>
  );
}
