"use client";

import { useCallback, useRef, useEffect } from "react";
import { useEditorStore } from "@/store/editor-store";
import { getBackground, heroFonts } from "@/lib/templates";
import * as fabric from "fabric";

const CANVAS_SIZE = 1024;

interface CanvasLayers {
  background: fabric.FabricObject | null;
  face: fabric.FabricImage | null;
  template: fabric.FabricObject | null;
  text: fabric.FabricText | null;
}

export function useCanvasEditor() {
  const canvasRef = useRef<fabric.Canvas | null>(null);
  const layersRef = useRef<CanvasLayers>({
    background: null,
    face: null,
    template: null,
    text: null,
  });

  const {
    croppedFace,
    uploadedImage,
    selectedTemplate,
    facePosition,
    setFacePosition,
    heroName,
    selectedFont,
    textColor,
    selectedBackground,
  } = useEditorStore();

  const initCanvas = useCallback((canvasEl: HTMLCanvasElement) => {
    if (canvasRef.current) {
      canvasRef.current.dispose();
    }

    const canvas = new fabric.Canvas(canvasEl, {
      width: CANVAS_SIZE,
      height: CANVAS_SIZE,
      backgroundColor: "#1e3a5f",
      selection: false,
    });

    canvasRef.current = canvas;
    return canvas;
  }, []);

  // Update background layer
  const updateBackground = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Remove old background
    if (layersRef.current.background) {
      canvas.remove(layersRef.current.background);
    }

    const bgConfig = getBackground(selectedBackground);
    if (!bgConfig) return;

    if (bgConfig.imagePath) {
      try {
        const img = await fabric.FabricImage.fromURL(bgConfig.imagePath);
        img.scaleToWidth(CANVAS_SIZE);
        img.scaleToHeight(CANVAS_SIZE);
        img.set({ selectable: false, evented: false });
        canvas.insertAt(0, img);
        layersRef.current.background = img;
        canvas.renderAll();
        return;
      } catch {
        // Fall through to solid color
      }
    }

    const rect = new fabric.Rect({
      width: CANVAS_SIZE,
      height: CANVAS_SIZE,
      fill: bgConfig.color,
      selectable: false,
      evented: false,
    });
    canvas.insertAt(0, rect);
    layersRef.current.background = rect;

    canvas.renderAll();
  }, [selectedBackground]);

  // Update face layer
  const updateFace = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Remove old face
    if (layersRef.current.face) {
      canvas.remove(layersRef.current.face);
      layersRef.current.face = null;
    }

    const faceDataUrl = croppedFace || uploadedImage;
    if (!faceDataUrl || !selectedTemplate) return;

    try {
      const img = await fabric.FabricImage.fromURL(faceDataUrl);
      const fz = selectedTemplate.faceZone;

      // Scale face to fit the face zone
      const scaleX = fz.width / (img.width || 1);
      const scaleY = fz.height / (img.height || 1);
      const scale = Math.max(scaleX, scaleY);

      img.set({
        left: facePosition.x,
        top: facePosition.y,
        scaleX: scale * facePosition.scaleX,
        scaleY: scale * facePosition.scaleY,
        angle: facePosition.angle,
        originX: "center",
        originY: "center",
        hasControls: true,
        hasBorders: true,
        cornerColor: "#8b5cf6",
        cornerStrokeColor: "#8b5cf6",
        borderColor: "#8b5cf6",
        cornerSize: 12,
        transparentCorners: false,
        cornerStyle: "circle",
      });

      // Insert face at index 1 (after background)
      const bgIndex = layersRef.current.background
        ? canvas.getObjects().indexOf(layersRef.current.background)
        : -1;
      canvas.insertAt(bgIndex + 1, img);
      layersRef.current.face = img;

      // Listen for face movement
      img.on("modified", () => {
        setFacePosition({
          x: img.left || 0,
          y: img.top || 0,
          scaleX: (img.scaleX || 1) / scale,
          scaleY: (img.scaleY || 1) / scale,
          angle: img.angle || 0,
        });
      });

      canvas.setActiveObject(img);
      canvas.renderAll();
    } catch (err) {
      console.error("Failed to load face image:", err);
    }
  }, [croppedFace, uploadedImage, selectedTemplate, facePosition, setFacePosition]);

  // Update template overlay layer
  const updateTemplate = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas || !selectedTemplate) return;

    // Remove old template
    if (layersRef.current.template) {
      canvas.remove(layersRef.current.template);
      layersRef.current.template = null;
    }

    try {
      const img = await fabric.FabricImage.fromURL(selectedTemplate.imagePath);
      img.scaleToWidth(CANVAS_SIZE);
      img.set({
        selectable: false,
        evented: false, // Click-through to face layer
        originX: "left",
        originY: "top",
      });

      // Insert after face (index 2 or wherever face ends up)
      const objects = canvas.getObjects();
      const faceIdx = layersRef.current.face
        ? objects.indexOf(layersRef.current.face)
        : objects.length - 1;
      canvas.insertAt(faceIdx + 1, img);
      layersRef.current.template = img;

      canvas.renderAll();
    } catch {
      // Template image not available - draw placeholder
      const rect = new fabric.Rect({
        left: 312,
        top: 300,
        width: 400,
        height: 500,
        fill: selectedTemplate.accentColor + "40",
        rx: 20,
        ry: 20,
        selectable: false,
        evented: false,
      });
      // head circle
      const circle = new fabric.Circle({
        left: 412,
        top: 200,
        radius: 100,
        fill: "transparent",
        stroke: selectedTemplate.accentColor + "60",
        strokeWidth: 3,
        strokeDashArray: [10, 5],
        selectable: false,
        evented: false,
        originX: "center",
        originY: "center",
      });

      const objects = canvas.getObjects();
      const faceIdx = layersRef.current.face
        ? objects.indexOf(layersRef.current.face)
        : objects.length - 1;
      canvas.insertAt(faceIdx + 1, rect);
      canvas.add(circle);
      layersRef.current.template = rect;

      canvas.renderAll();
    }
  }, [selectedTemplate]);

  // Update text layer
  const updateText = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Remove old text
    if (layersRef.current.text) {
      canvas.remove(layersRef.current.text);
      layersRef.current.text = null;
    }

    if (!heroName.trim()) {
      canvas.renderAll();
      return;
    }

    const fontConfig = heroFonts.find((f) => f.id === selectedFont);
    const fontFamily = fontConfig?.family || "Impact, sans-serif";

    const text = new fabric.FabricText(heroName.toUpperCase(), {
      left: CANVAS_SIZE / 2,
      top: CANVAS_SIZE - 80,
      originX: "center",
      originY: "center",
      fontSize: 64,
      fontFamily,
      fill: textColor,
      stroke: "#000000",
      strokeWidth: 3,
      shadow: new fabric.Shadow({
        color: "rgba(0,0,0,0.5)",
        blur: 10,
        offsetX: 2,
        offsetY: 2,
      }),
      selectable: false,
      evented: false,
    });

    canvas.add(text);
    layersRef.current.text = text;
    canvas.renderAll();
  }, [heroName, selectedFont, textColor]);

  // Build all layers
  const buildLayers = useCallback(async () => {
    await updateBackground();
    await updateFace();
    await updateTemplate();
    updateText();
  }, [updateBackground, updateFace, updateTemplate, updateText]);

  // Export canvas
  const exportCanvas = useCallback(
    (format: "png" | "jpeg" = "png", quality = 1): string => {
      const canvas = canvasRef.current;
      if (!canvas) return "";

      // Deselect before export
      canvas.discardActiveObject();
      canvas.renderAll();

      return canvas.toDataURL({
        format,
        quality,
        multiplier: 1,
      });
    },
    []
  );

  const dispose = useCallback(() => {
    if (canvasRef.current) {
      canvasRef.current.dispose();
      canvasRef.current = null;
    }
  }, []);

  // Re-render text on changes
  useEffect(() => {
    if (canvasRef.current) {
      updateText();
    }
  }, [heroName, selectedFont, textColor, updateText]);

  // Re-render background on changes
  useEffect(() => {
    if (canvasRef.current) {
      updateBackground();
    }
  }, [selectedBackground, updateBackground]);

  return {
    canvasRef: canvasRef,
    initCanvas,
    buildLayers,
    updateBackground,
    updateFace,
    updateTemplate,
    updateText,
    exportCanvas,
    dispose,
  };
}
