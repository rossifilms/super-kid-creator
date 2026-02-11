"use client";

import { useEditorStore } from "@/store/editor-store";
import { useEffect } from "react";
import Link from "next/link";

export default function PrintPage() {
  const { exportDataUrl, heroName } = useEditorStore();

  useEffect(() => {
    if (exportDataUrl) {
      // Auto-trigger print dialog after a short delay
      setTimeout(() => window.print(), 500);
    }
  }, [exportDataUrl]);

  if (!exportDataUrl) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-gray-500 text-lg">No image to print.</p>
        <Link
          href="/create"
          className="px-5 py-2 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-colors"
        >
          Create a Superhero
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Print controls - hidden when printing */}
      <div className="no-print p-4 bg-gray-50 border-b flex items-center justify-between">
        <Link href="/create" className="text-primary font-medium">
          ← Back to Editor
        </Link>
        <button
          onClick={() => window.print()}
          className="px-5 py-2 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-colors"
        >
          Print
        </button>
      </div>

      {/* Printable area */}
      <div className="print-area flex flex-col items-center justify-center min-h-[calc(100vh-60px)] p-8">
        {heroName && (
          <h1 className="text-3xl font-bold text-gray-900 mb-6 no-print">
            {heroName}
          </h1>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={exportDataUrl}
          alt={`${heroName || "Superhero"} Portrait`}
          className="max-w-full max-h-[80vh] object-contain shadow-xl rounded-lg"
        />
      </div>
    </div>
  );
}
