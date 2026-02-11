"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import EditorLayout from "@/components/editor/EditorLayout";
import { useEditorStore } from "@/store/editor-store";

function CreateContent() {
  const reset = useEditorStore((s) => s.reset);
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");

  const initialTab =
    mode === "faceswap" ? "faceswap" : mode === "ai" ? "ai" : "upload";

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-amber-50">
      <nav className="px-6 py-4 flex items-center justify-between max-w-6xl mx-auto border-b border-gray-100">
        <Link href="/" className="flex items-center gap-2" onClick={reset}>
          <span className="text-2xl">⚡</span>
          <span className="font-bold text-xl text-primary">
            Super Kid Creator
          </span>
        </Link>
        <button
          onClick={reset}
          className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          Start Over
        </button>
      </nav>

      <EditorLayout initialTab={initialTab} />
    </div>
  );
}

export default function CreatePage() {
  return (
    <Suspense>
      <CreateContent />
    </Suspense>
  );
}
