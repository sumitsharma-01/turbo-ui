import React from "react";
import type { VerticalStepperProps, StepStatus } from "./types";
import {
  rootContainerClass,
  headerRegionClass,
  stepperContainerClass,
  stepRowClass,
  stepRowButtonClass,
  indicatorColumnClass,
  dotContainerClass,
  activeDotRingClass,
  activeDotCenterClass,
  inactiveDotClass,
  connectorClass,
  stepContentClass,
  stepTitleClass,
  stepDescriptionClass,
} from "./styles";

const getStepStatus = (stepIndex: number, currentIndex: number): StepStatus =>
  stepIndex === currentIndex ? "active" : "inactive";

const VerticalStepper: React.FC<VerticalStepperProps> = ({
  steps,
  currentIndex,
  headerContent,
  onStepClick,
}) => {
  const isClickable = !!onStepClick;

  return (
    <div className={rootContainerClass()} data-testid="vertical-stepper">
      {headerContent ? (
        <div
          className={headerRegionClass()}
          data-testid="vertical-stepper-header"
        >
          {headerContent}
        </div>
      ) : null}

      <div
        className={stepperContainerClass()}
        role="list"
        aria-label="Progress steps"
        data-testid="vertical-stepper-steps"
      >
        {steps.map((step, index) => {
          const status = getStepStatus(index, currentIndex);

          const stepInner = (
            <>
              <div className={indicatorColumnClass()}>
                <div className={dotContainerClass()}>
                  {status === "active" ? (
                    <div className={activeDotRingClass()}>
                      <div className={activeDotCenterClass()} />
                    </div>
                  ) : (
                    <div className={inactiveDotClass()} />
                  )}
                </div>

                {index < steps.length - 1 && (
                  <div
                    className={connectorClass({ status })}
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className={stepContentClass()}>
                <p
                  className={stepTitleClass({ status })}
                  data-testid={`step-title-${index}`}
                >
                  {step.title}
                </p>

                {step.description && (
                  <p
                    className={stepDescriptionClass({ status })}
                    data-testid={`step-description-${index}`}
                  >
                    {step.description}
                  </p>
                )}

                {step.content && (
                  <div data-testid={`step-content-${index}`}>
                    {step.content}
                  </div>
                )}
              </div>
            </>
          );

          return isClickable ? (
            <button
              key={step.id}
              type="button"
              className={stepRowButtonClass()}
              onClick={() => onStepClick(index, steps[index])}
              aria-label={`Step ${index + 1}: ${step.title} - ${status}`}
              aria-current={status === "active" ? "step" : undefined}
              data-testid={`step-item-${index}`}
            >
              {stepInner}
            </button>
          ) : (
            <div
              key={step.id}
              className={stepRowClass()}
              role="listitem"
              aria-current={status === "active" ? "step" : undefined}
              data-testid={`step-item-${index}`}
            >
              {stepInner}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VerticalStepper;

export type { VerticalStepperProps, StepItem, StepStatus } from "./types";
