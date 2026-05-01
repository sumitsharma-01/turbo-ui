import type React from "react";
export type StepStatus = "active" | "inactive";
export interface StepItem {
    /** Unique identifier for the step */
    id: string;
    /** Step title text */
    title: string;
    /** Optional description text below the title */
    description?: string;
    /** Optional custom content rendered below the step text */
    content?: React.ReactNode;
}
export interface VerticalStepperProps {
    /** Array of step items to render */
    steps: StepItem[];
    /** Zero-based index of the currently active step */
    currentIndex: number;
    /** Optional header region above the step list (e.g. car preview, illustration) */
    headerContent?: React.ReactNode;
    /** Optional click handler when a step is clicked */
    onStepClick?: (index: number, step: StepItem) => void;
}
//# sourceMappingURL=types.d.ts.map