import React from "react";

interface BookingStepperProps {
  currentStep: 1 | 2 | 3 | 4;
}

const STEPS = [
  { step: 1, title: "Service", subtitle: "Visit & doctor" },
  { step: 2, title: "Time", subtitle: "Date & slot" },
  { step: 3, title: "Details", subtitle: "Your info" },
  { step: 4, title: "Confirm", subtitle: "Final review" },
] as const;

export function BookingStepper({ currentStep }: BookingStepperProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm lg:gap-gutter-md">
      {STEPS.map((item) => {
        const isCompleted = item.step < currentStep;
        const isActive = item.step === currentStep;
        return (
          <div
            key={item.step}
            className={`rounded-lg border px-gutter-md py-3 flex items-center gap-3 transition-colors ${
              isActive
                ? "border-button-blue bg-light-surface shadow-sm"
                : isCompleted
                ? "border-light-outline-variant bg-soft-blue/70"
                : "border-light-outline-variant/70 bg-light-surface"
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-headline text-label-md shrink-0 ${
                isActive
                  ? "bg-button-blue text-light-on-primary"
                  : isCompleted
                  ? "bg-light-surface-container text-button-blue"
                  : "bg-soft-blue text-light-on-surface-variant border border-light-outline-variant"
              }`}
            >
              {isCompleted ? (
                <span
                  className="material-symbols-outlined text-base"
                  aria-hidden="true"
                >
                  check
                </span>
              ) : (
                item.step
              )}
            </div>
            <div className="min-w-0">
              <p className="font-headline text-label-md text-navy-text leading-tight">
                {item.title}
              </p>
              <p
                className={`font-label text-label-sm leading-tight ${
                  isActive || isCompleted
                    ? "text-button-blue"
                    : "text-light-on-surface-variant"
                }`}
              >
                {isCompleted ? "Completed" : item.subtitle}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
