import { cva } from "class-variance-authority";

export const formBuilderContainerClass = cva(
  "w-full rounded-160 border border-slate-200 bg-white p-160",
);

export const formBuilderBodyClass = cva("flex flex-col gap-140");

export const formBuilderFieldClass = cva("flex flex-col gap-60");

export const formBuilderFieldLabelClass = cva(
  "text-fs-150 font-semibold text-slate-900",
);

export const formBuilderHelperTextClass = cva(
  "text-fs-120 font-normal text-slate-500",
);

export const formBuilderErrorTextClass = cva(
  "text-fs-120 font-medium text-race-flame-700",
);

export const formBuilderRadioOptionsClass = cva("flex flex-col gap-80");

export const formBuilderActionsClass = cva("flex flex-col gap-80 pt-40");

export const formBuilderActionButtonClass = cva("flex-1 min-w-0");

export const formBuilderSchemaErrorClass = cva(
  "text-fs-130 font-semibold text-race-flame-700",
);
