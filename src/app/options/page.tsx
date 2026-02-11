"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useHeroFlowStore } from "@/store/hero-flow-store";

const genders = [
  { id: "male", label: "Male", icon: "👦" },
  { id: "female", label: "Female", icon: "👧" },
] as const;

const ageRanges = [
  { id: "3-5", label: "3–5" },
  { id: "6-8", label: "6–8" },
  { id: "9-11", label: "9–11" },
  { id: "12-14", label: "12–14" },
] as const;

const hairColors = [
  { id: "black", label: "Black", color: "#1a1a1a" },
  { id: "brown", label: "Brown", color: "#6B3A2A" },
  { id: "blonde", label: "Blonde", color: "#D4A843" },
  { id: "red", label: "Red", color: "#B83A1B" },
  { id: "auburn", label: "Auburn", color: "#8B3A1A" },
  { id: "white", label: "White", color: "#E8E4E0" },
] as const;

export default function OptionsPage() {
  const router = useRouter();
  const [gender, setGender] = useState<string | null>(null);
  const [age, setAge] = useState<string | null>(null);
  const [hairColor, setHairColor] = useState<string | null>(null);

  const allSelected = gender && age && hairColor;

  const setOptions = useHeroFlowStore((s) => s.setOptions);

  const handleNext = () => {
    if (gender && age && hairColor) {
      setOptions({ gender, age, hairColor });
    }
    router.push("/select-hero");
  };

  return (
    <div className="min-h-screen bg-surface-dark text-white">
      {/* Progress Bar */}
      <div className="w-full bg-white/5">
        <div className="h-1 bg-gradient-to-r from-primary to-primary-light w-2/3 transition-all" />
      </div>

      {/* Header */}
      <div className="max-w-2xl mx-auto px-6 pt-10 pb-6">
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
          Step 2 of 3
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">
          Customize Your Hero
        </h1>
        <p className="text-white/40 text-lg">
          Tell us about yourself so we can create the perfect match.
        </p>
      </div>

      {/* Options */}
      <div className="max-w-2xl mx-auto px-6 pb-10 space-y-10">
        {/* Gender */}
        <div>
          <h2 className="text-lg font-bold mb-4 text-white/80">Gender</h2>
          <div className="grid grid-cols-2 gap-4">
            {genders.map((g) => (
              <button
                key={g.id}
                onClick={() => setGender(g.id)}
                className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all ${
                  gender === g.id
                    ? "border-primary bg-primary/10 shadow-lg shadow-primary/10"
                    : "border-white/10 hover:border-white/20 bg-white/[0.02]"
                }`}
              >
                <span className="text-3xl">{g.icon}</span>
                <span className="font-semibold text-lg">{g.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Age Range */}
        <div>
          <h2 className="text-lg font-bold mb-4 text-white/80">Age Range</h2>
          <div className="grid grid-cols-4 gap-3">
            {ageRanges.map((a) => (
              <button
                key={a.id}
                onClick={() => setAge(a.id)}
                className={`p-4 rounded-xl border-2 text-center font-bold transition-all ${
                  age === a.id
                    ? "border-primary bg-primary/10 text-primary-light shadow-lg shadow-primary/10"
                    : "border-white/10 hover:border-white/20 bg-white/[0.02] text-white/60"
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>

        {/* Hair Color */}
        <div>
          <h2 className="text-lg font-bold mb-4 text-white/80">Hair Color</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {hairColors.map((h) => (
              <button
                key={h.id}
                onClick={() => setHairColor(h.id)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  hairColor === h.id
                    ? "border-primary bg-primary/10 shadow-lg shadow-primary/10"
                    : "border-white/10 hover:border-white/20 bg-white/[0.02]"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full border-2 ${
                    hairColor === h.id ? "border-primary scale-110" : "border-white/10"
                  } transition-all`}
                  style={{ backgroundColor: h.color }}
                />
                <span className="text-xs font-medium text-white/60">
                  {h.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="max-w-2xl mx-auto px-6 pb-12">
        <button
          onClick={handleNext}
          disabled={!allSelected}
          className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${
            allSelected
              ? "bg-gradient-to-r from-primary to-primary-light text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5"
              : "bg-white/5 text-white/20 cursor-not-allowed"
          }`}
        >
          Next: Choose Your Hero
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </button>
        {!allSelected && (
          <p className="text-center text-white/20 text-sm mt-3">
            Select all options to continue
          </p>
        )}
      </div>
    </div>
  );
}
