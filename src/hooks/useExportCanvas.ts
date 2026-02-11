"use client";

import { useCallback } from "react";
import { useEditorStore } from "@/store/editor-store";

export function useExportCanvas() {
  const { heroName, exportDataUrl } = useEditorStore();

  const downloadPNG = useCallback(() => {
    if (!exportDataUrl) return;

    const link = document.createElement("a");
    link.download = `${heroName || "superhero"}-portrait.png`;
    link.href = exportDataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [exportDataUrl, heroName]);

  const downloadPDF = useCallback(async () => {
    if (!exportDataUrl) return;

    const { jsPDF } = await import("jspdf");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    // A4 dimensions in mm
    const pageWidth = 210;
    const pageHeight = 297;

    // Center the image on the page (square image, fit to width with margin)
    const margin = 20;
    const imgSize = pageWidth - margin * 2;
    const y = (pageHeight - imgSize) / 2;

    pdf.addImage(exportDataUrl, "PNG", margin, y, imgSize, imgSize);

    // Add hero name as title
    if (heroName) {
      pdf.setFontSize(24);
      pdf.setFont("helvetica", "bold");
      pdf.text(heroName.toUpperCase(), pageWidth / 2, y - 5, {
        align: "center",
      });
    }

    pdf.save(`${heroName || "superhero"}-portrait.pdf`);
  }, [exportDataUrl, heroName]);

  const printImage = useCallback(() => {
    if (!exportDataUrl) return;

    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${heroName || "Superhero"} Portrait</title>
          <style>
            body {
              margin: 0;
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
              background: white;
            }
            img {
              max-width: 90vw;
              max-height: 90vh;
              object-fit: contain;
            }
            @media print {
              img {
                max-width: 100%;
                max-height: 100vh;
              }
            }
          </style>
        </head>
        <body>
          <img src="${exportDataUrl}" alt="${heroName || "Superhero"} Portrait" />
          <script>
            window.onload = function() {
              setTimeout(function() { window.print(); }, 300);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  }, [exportDataUrl, heroName]);

  return { downloadPNG, downloadPDF, printImage };
}
