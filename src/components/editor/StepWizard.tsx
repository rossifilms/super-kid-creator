"use client";

import { useEditorStore, type EditorStep } from "@/store/editor-store";

const steps: { key: EditorStep; label: string; number: number }[] = [
  { key: "upload", label: "Upload", number: 1 },
  { key: "template", label: "Template", number: 2 },
  { key: "customize", label: "Customize", number: 3 },
  { key: "preview", label: "Preview", number: 4 },
];

const stepOrder: EditorStep[] = ["upload", "template", "customize", "preview"];

function canNavigateTo(current: EditorStep, target: EditorStep): boolean {
  return stepOrder.indexOf(target) <= stepOrder.indexOf(current);
}

export default function StepWizard() {
  const { currentStep, setStep } = useEditorStore();

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8">
      {steps.map((step, i) => {
        const isActive = step.key === currentStep;
        const isPast = stepOrder.indexOf(step.key) < stepOrder.indexOf(currentStep);
        const clickable = canNavigateTo(currentStep, step.key);

        return (
          <div key={step.key} className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => clickable && setStep(step.key)}
              disabled={!clickable}
              className={`
                flex items-center gap-2 px-3 py-2 rounded-xl transition-all text-sm sm:text-base
                ${clickable ? "cursor-pointer" : "cursor-default"}
                ${isActive ? "bg-primary text-white shadow-md" : ""}
                ${isPast ? "bg-primary/10 text-primary" : ""}
                ${!isActive && !isPast ? "text-gray-400" : ""}
              `}
            >
              <span
                className={`
                  w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                  ${isActive ? "bg-white text-primary" : ""}
                  ${isPast ? "bg-primary text-white" : ""}
                  ${!isActive && !isPast ? "bg-gray-200 text-gray-500" : ""}
                `}
              >
                {isPast ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step.number
                )}
              </span>
              <span className="hidden sm:inline font-medium">{step.label}</span>
            </button>

            {i < steps.length - 1 && (
              <div
                className={`w-6 sm:w-10 h-0.5 ${
                  isPast ? "bg-primary" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
