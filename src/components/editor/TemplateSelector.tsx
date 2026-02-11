"use client";

import { templates, type TemplateConfig } from "@/lib/templates";
import { useEditorStore } from "@/store/editor-store";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function TemplateSelector() {
  const { selectedTemplate, setSelectedTemplate, setStep, setSelectedBackground } =
    useEditorStore();

  const handleSelect = (template: TemplateConfig) => {
    setSelectedTemplate(template);
    setSelectedBackground(template.defaultBackground);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-3xl">
        {templates.map((template) => (
          <Card
            key={template.id}
            selected={selectedTemplate?.id === template.id}
            hoverable
            onClick={() => handleSelect(template)}
            className="p-0"
          >
            <div
              className="aspect-square relative flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: template.accentColor + "15" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={template.thumbnailPath}
                alt={template.name}
                className="w-full h-full object-contain p-2"
              />
              {selectedTemplate?.id === template.id && (
                <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </div>
            <div className="p-3">
              <p className="font-bold text-sm text-gray-900">
                {template.name}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                {template.description}
              </p>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex gap-3">
        <Button variant="ghost" onClick={() => setStep("upload")}>
          ← Back
        </Button>
        <Button
          onClick={() => setStep("customize")}
          disabled={!selectedTemplate}
        >
          Customize →
        </Button>
      </div>
    </div>
  );
}
