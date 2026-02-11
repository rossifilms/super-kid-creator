"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useHeroFlowStore } from "@/store/hero-flow-store";

const steps = [
  "Uploading face photo",
  "Analyzing facial features",
  "Mapping face to hero template",
  "Blending and compositing",
  "Adding finishing touches",
  "Rendering final image",
];

export default function ProcessingPage() {
  const router = useRouter();
  const { facePhotos, selectedHero, gender, replicateKey, setReplicateKey, setResultImage } =
    useHeroFlowStore();

  const [keyInput, setKeyInput] = useState(replicateKey);
  const [phase, setPhase] = useState<"key" | "processing" | "done" | "error">(
    replicateKey ? "processing" : "key"
  );
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState("");
  const [resultUrl, setResultUrl] = useState<string | null>(null);

  // Use refs for cancellation
  const cancelledRef = useRef(false);
  const stepIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasStartedRef = useRef(false);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cancelledRef.current = true;
      if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
    };
  }, []);

  // Redirect if no data
  useEffect(() => {
    if (!selectedHero || !facePhotos.front) {
      router.replace("/upload");
    }
  }, [selectedHero, facePhotos.front, router]);

  // Auto-start if we have a key
  useEffect(() => {
    if (replicateKey && selectedHero && facePhotos.front && !hasStartedRef.current) {
      hasStartedRef.current = true;
      startProcessing(replicateKey);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function startProcessing(apiKey: string) {
    cancelledRef.current = false;
    setPhase("processing");
    setProgress(0);
    setCurrentStep(0);

    // Animate progress
    let stepIdx = 0;
    let currentPct = 0;
    if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
    stepIntervalRef.current = setInterval(() => {
      if (cancelledRef.current) return;
      if (stepIdx < steps.length - 1) {
        stepIdx += 1;
        setCurrentStep(stepIdx);
      }
      if (currentPct < 60) {
        currentPct = Math.min(currentPct + 12, 60);
      } else {
        currentPct = Math.min(currentPct + 1.5, 99);
      }
      setProgress(currentPct);
    }, 2000);

    try {
      // Start the face swap
      const startRes = await fetch("/api/hero-swap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Replicate-Key": apiKey,
        },
        body: JSON.stringify({
          faceImage: facePhotos.front,
          heroImagePath: selectedHero!.image,
          gender: gender || "male",
        }),
      });

      if (cancelledRef.current) return;

      const startData = await startRes.json();

      if (!startRes.ok) {
        throw new Error(startData.error || "Failed to start face swap");
      }

      const { predictionId } = startData;

      // Poll for result with cancellation support
      const pollForResult = async (): Promise<string> => {
        while (!cancelledRef.current) {
          const pollRes = await fetch(`/api/face-swap/${predictionId}`, {
            headers: { "X-Replicate-Key": apiKey },
          });

          if (cancelledRef.current) throw new Error("Cancelled");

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

          // Wait 3s between polls
          await new Promise((r) => setTimeout(r, 3000));
        }
        throw new Error("Cancelled");
      };

      const output = await pollForResult();

      if (cancelledRef.current) return;

      if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
      setProgress(100);
      setCurrentStep(steps.length - 1);
      setResultUrl(output);
      setResultImage(output);

      await new Promise((r) => setTimeout(r, 600));
      if (!cancelledRef.current) setPhase("done");
    } catch (err) {
      if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
      if (cancelledRef.current) return;
      const msg = err instanceof Error ? err.message : "An unexpected error occurred";
      if (msg !== "Cancelled") {
        setError(msg);
        setPhase("error");
      }
    }
  }

  const handleKeySubmit = () => {
    if (!keyInput.trim()) return;
    setReplicateKey(keyInput.trim());
    hasStartedRef.current = true;
    startProcessing(keyInput.trim());
  };

  const handleRetry = () => {
    setError("");
    cancelledRef.current = true;
    setTimeout(() => {
      startProcessing(replicateKey);
    }, 100);
  };

  if (!selectedHero || !facePhotos.front) return null;

  return (
    <div className="min-h-screen bg-surface-dark text-white flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[120px] pointer-events-none" />

      {/* ── API Key Entry ── */}
      {phase === "key" && (
        <div className="z-10 flex flex-col items-center w-full max-w-md animate-fade-in">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
            <svg className="w-7 h-7 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
            </svg>
          </div>
          <h2 className="text-2xl font-extrabold mb-2 text-center">
            Enter Your Replicate API Key
          </h2>
          <p className="text-white/40 text-sm mb-6 text-center">
            We use Replicate&apos;s face-swap AI to create your superhero.
            Your key is stored locally and never sent to our servers.
          </p>
          <input
            type="password"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleKeySubmit()}
            placeholder="r8_xxxxxxxxxxxxxxxxxx"
            className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm font-mono mb-4"
          />
          <button
            onClick={handleKeySubmit}
            disabled={!keyInput.trim()}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-all ${
              keyInput.trim()
                ? "bg-gradient-to-r from-primary to-primary-light text-white shadow-lg shadow-primary/30 hover:shadow-xl"
                : "bg-white/5 text-white/20 cursor-not-allowed"
            }`}
          >
            Start Processing
          </button>
        </div>
      )}

      {/* ── Processing View ── */}
      {phase === "processing" && (
        <div className="z-10 flex flex-col items-center w-full max-w-md">
          {/* Pulsing hero thumbnail */}
          <div className="w-32 h-40 rounded-2xl overflow-hidden border-2 border-primary/30 shadow-xl shadow-primary/10 mb-10 animate-pulse-slow">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedHero.image}
              alt={selectedHero.name}
              className="w-full h-full object-cover"
            />
          </div>

          <h2 className="text-2xl font-extrabold mb-2 text-center">
            Creating Your Superhero
          </h2>
          <p className="text-white/30 text-sm mb-8 text-center">
            This usually takes 30–60 seconds...
          </p>

          {/* Progress bar */}
          <div className="w-full bg-white/5 rounded-full h-3 mb-4 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary via-primary-light to-accent rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex justify-between w-full mb-6">
            <span className="text-sm text-white/40">
              {steps[currentStep]}...
            </span>
            <span className="text-sm font-bold text-primary-light">
              {Math.round(progress)}%
            </span>
          </div>

          {/* Step checklist */}
          <div className="w-full space-y-3">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                {i < currentStep ? (
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                ) : i === currentStep ? (
                  <div className="w-6 h-6 rounded-full border-2 border-primary-light flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary-light animate-pulse" />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-white/10 flex-shrink-0" />
                )}
                <span
                  className={`text-sm ${
                    i < currentStep
                      ? "text-green-400/70"
                      : i === currentStep
                      ? "text-white font-medium"
                      : "text-white/20"
                  }`}
                >
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Done View ── */}
      {phase === "done" && resultUrl && (
        <div className="z-10 flex flex-col items-center animate-fade-in">
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mb-6">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2 text-center">
            Your Superhero is Ready!
          </h1>
          <p className="text-white/40 text-lg mb-8 text-center">
            Meet your new hero identity:{" "}
            <span className="text-primary-light font-semibold">{selectedHero.name}</span>
          </p>

          <div className="w-64 h-80 sm:w-80 sm:h-[420px] rounded-2xl overflow-hidden border-2 border-primary/40 shadow-2xl shadow-primary/20 mb-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resultUrl}
              alt={selectedHero.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
            <a
              href={resultUrl}
              download={`${selectedHero.name.toLowerCase().replace(/\s+/g, "-")}-superhero.png`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-4 rounded-2xl font-bold text-lg bg-gradient-to-r from-primary to-primary-light text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Download
            </a>
            <button
              onClick={() => router.push("/")}
              className="flex-1 py-4 rounded-2xl font-bold text-lg border-2 border-white/10 text-white/60 hover:border-white/30 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              Start Over
            </button>
          </div>
        </div>
      )}

      {/* ── Error View ── */}
      {phase === "error" && (
        <div className="z-10 flex flex-col items-center w-full max-w-md animate-fade-in">
          <div className="w-14 h-14 rounded-2xl bg-danger/10 flex items-center justify-center mb-6">
            <svg className="w-7 h-7 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <h2 className="text-2xl font-extrabold mb-2 text-center">
            Something Went Wrong
          </h2>
          <p className="text-white/40 text-sm mb-6 text-center">{error}</p>
          <div className="flex gap-4 w-full">
            <button
              onClick={() => {
                setError("");
                cancelledRef.current = true;
                setPhase("key");
                setKeyInput(replicateKey);
              }}
              className="flex-1 py-4 rounded-2xl font-bold text-lg border-2 border-white/10 text-white/60 hover:border-white/30 hover:text-white transition-all"
            >
              Change Key
            </button>
            <button
              onClick={handleRetry}
              className="flex-1 py-4 rounded-2xl font-bold text-lg bg-gradient-to-r from-primary to-primary-light text-white shadow-lg shadow-primary/30 hover:shadow-xl transition-all"
            >
              Retry
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
