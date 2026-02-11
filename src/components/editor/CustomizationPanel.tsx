"use client";

import { useEditorStore } from "@/store/editor-store";
import { backgrounds, heroFonts } from "@/lib/templates";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import dynamic from "next/dynamic";

const CanvasEditor = dynamic(() => import("./CanvasEditor"), {
  ssr: false,
  loading: () => (
    <div className="aspect-square max-w-lg bg-gray-100 rounded-2xl animate-pulse" />
  ),
});

const textColors = [
  { id: "white", color: "#ffffff", label: "White" },
  { id: "gold", color: "#fbbf24", label: "Gold" },
  { id: "red", color: "#ef4444", label: "Red" },
  { id: "blue", color: "#3b82f6", label: "Blue" },
  { id: "green", color: "#22c55e", label: "Green" },
  { id: "pink", color: "#ec4899", label: "Pink" },
];

export default function CustomizationPanel() {
  const {
    heroName,
    setHeroName,
    selectedFont,
    setSelectedFont,
    textColor,
    setTextColor,
    selectedBackground,
    setSelectedBackground,
    setStep,
  } = useEditorStore();

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      {/* Canvas */}
      <div className="flex-1 flex justify-center w-full lg:w-auto">
        <div className="w-full max-w-lg">
          <CanvasEditor />
        </div>
      </div>

      {/* Controls */}
      <div className="w-full lg:w-80 flex flex-col gap-6">
        {/* Hero Name */}
        <div>
          <Input
            label="Hero Name"
            placeholder="e.g. Captain Amazing"
            value={heroName}
            onChange={(e) => setHeroName(e.target.value)}
            maxLength={24}
          />
          <p className="text-xs text-gray-400 mt-1">
            {heroName.length}/24 characters
          </p>
        </div>

        {/* Font */}
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">
            Font Style
          </label>
          <div className="grid grid-cols-2 gap-2">
            {heroFonts.map((font) => (
              <button
                key={font.id}
                onClick={() => setSelectedFont(font.id)}
                className={`
                  px-3 py-2 rounded-lg border-2 text-sm font-medium transition-all cursor-pointer
                  ${
                    selectedFont === font.id
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-gray-200 hover:border-gray-300"
                  }
                `}
                style={{ fontFamily: font.family }}
              >
                {font.name}
              </button>
            ))}
          </div>
        </div>

        {/* Text Color */}
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">
            Name Color
          </label>
          <div className="flex gap-2 flex-wrap">
            {textColors.map((c) => (
              <button
                key={c.id}
                onClick={() => setTextColor(c.color)}
                className={`
                  w-9 h-9 rounded-full border-2 transition-all cursor-pointer
                  ${
                    textColor === c.color
                      ? "border-primary ring-2 ring-primary/30 scale-110"
                      : "border-gray-300 hover:scale-105"
                  }
                `}
                style={{ backgroundColor: c.color }}
                title={c.label}
              />
            ))}
          </div>
        </div>

        {/* Background */}
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">
            Background
          </label>
          <div className="grid grid-cols-5 gap-2">
            {backgrounds.map((bg) => (
              <button
                key={bg.id}
                onClick={() => setSelectedBackground(bg.id)}
                className={`
                  w-full aspect-square rounded-lg border-2 transition-all cursor-pointer
                  ${
                    selectedBackground === bg.id
                      ? "border-primary ring-2 ring-primary/30 scale-105"
                      : "border-gray-200 hover:border-gray-300 hover:scale-105"
                  }
                `}
                style={{ backgroundColor: bg.color }}
                title={bg.name}
              />
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-3 pt-2">
          <Button variant="ghost" onClick={() => setStep("template")}>
            ← Back
          </Button>
          <Button onClick={() => setStep("preview")} className="flex-1">
            Preview →
          </Button>
        </div>
      </div>
    </div>
  );
}
