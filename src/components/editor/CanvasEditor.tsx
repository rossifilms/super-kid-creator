"use client";

import { useEffect, useRef, useCallback } from "react";
import { useCanvasEditor } from "@/hooks/useCanvasEditor";
import { useEditorStore } from "@/store/editor-store";

interface CanvasEditorProps {
  onReady?: () => void;
}

export default function CanvasEditor({ onReady }: CanvasEditorProps) {
  const canvasElRef = useRef<HTMLCanvasElement>(null);
  const initializedRef = useRef(false);
  const { initCanvas, buildLayers, dispose } = useCanvasEditor();
  const { selectedTemplate, croppedFace, uploadedImage } = useEditorStore();

  const init = useCallback(async () => {
    if (!canvasElRef.current || initializedRef.current) return;
    if (!selectedTemplate) return;

    initializedRef.current = true;
    initCanvas(canvasElRef.current);
    await buildLayers();
    onReady?.();
  }, [initCanvas, buildLayers, onReady, selectedTemplate]);

  useEffect(() => {
    init();
    return () => {
      dispose();
      initializedRef.current = false;
    };
  }, [init, dispose]);

  // Rebuild when face or template changes
  useEffect(() => {
    if (initializedRef.current && selectedTemplate) {
      buildLayers();
    }
  }, [selectedTemplate, croppedFace, uploadedImage, buildLayers]);

  return (
    <div className="relative">
      <div className="rounded-2xl overflow-hidden shadow-xl border-2 border-gray-200 bg-gray-900 inline-block">
        <canvas
          ref={canvasElRef}
          className="max-w-full"
          style={{ maxWidth: "100%", height: "auto" }}
        />
      </div>
      <p className="text-xs text-gray-400 mt-2 text-center">
        Drag the face to reposition &bull; Use corners to resize &bull; Grab
        outside corners to rotate
      </p>
    </div>
  );
}
