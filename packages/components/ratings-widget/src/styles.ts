import { Modes } from "@/utils/mode";
import { cva } from "class-variance-authority";

export const widgetContainerClass = cva("w-full", {
  variants: {
    mode: {
      [Modes.Light]: "bg-white",
      [Modes.Dark]: "bg-slate-900",
    },
    addExtraPadding: {
      true: "py-3",
      false: "",
    },
  },
  defaultVariants: {
    mode: Modes.Light,
    addExtraPadding: false,
  },
});

export const widgetContentClass = cva(
  "flex flex-col gap-120 items-start p-120 w-full",
  {
    variants: {
      mode: {
        [Modes.Light]: "",
        [Modes.Dark]: "",
      },
    },
    defaultVariants: {
      mode: Modes.Light,
    },
  },
);

export const titleClass = cva("font-semibold leading-180 text-fs-150", {
  variants: {
    mode: {
      [Modes.Light]: "text-slate-900",
      [Modes.Dark]: "text-white",
    },
  },
  defaultVariants: {
    mode: Modes.Light,
  },
});

export const requiredAsteriskClass = cva(
  "font-medium leading-180 text-fs-150",
  {
    variants: {
      mode: {
        [Modes.Light]: "text-race-flame-700",
        [Modes.Dark]: "text-race-flame-500",
      },
    },
    defaultVariants: {
      mode: Modes.Light,
    },
  },
);

export const helperTextClass = cva("font-normal leading-170 text-fs-110", {
  variants: {
    mode: {
      [Modes.Light]: "text-slate-500",
      [Modes.Dark]: "text-slate-400",
    },
  },
  defaultVariants: {
    mode: Modes.Light,
  },
});

export const ratingWrapperClass = cva(
  "flex flex-col gap-80 items-start w-full",
  {
    variants: {
      mode: {
        [Modes.Light]: "",
        [Modes.Dark]: "",
      },
    },
    defaultVariants: {
      mode: Modes.Light,
    },
  },
);

export const chipGridClass = cva("inline-grid w-full", {
  variants: {
    columns: {
      2: "grid-cols-3",
      3: "grid-cols-3",
    },
  },
  defaultVariants: {
    columns: 3,
  },
});

export const ratingChipClass = cva(
  "flex flex-col gap-1 h-[780px] items-center justify-center p-80 rounded-120 border border-solid transition-colors",
  {
    variants: {
      mode: {
        [Modes.Light]: "bg-white border-brand-blue-200",
        [Modes.Dark]: "bg-white text-slate-900 ",
      },
      selected: {
        true: "",
        false: "",
      },
    },
    defaultVariants: {
      mode: Modes.Light,
      selected: false,
    },
    compoundVariants: [
      {
        mode: Modes.Light,
        selected: true,
        class: "bg-brand-blue-25 border-brand-blue-300",
      },
      {
        mode: Modes.Dark,
        selected: true,
        class: "bg-brand-blue-25 border-brand-blue-300",
      },
    ],
  },
);

export const chipIconClass = cva(
  "w-6 h-6 rounded-200 shrink-0 flex items-center justify-center",
  {
    variants: {
      mode: {
        [Modes.Light]: "text-slate-900",
        [Modes.Dark]: "text-slate-900",
      },
    },
    defaultVariants: {
      mode: Modes.Light,
    },
  },
);

export const chipLabelClass = cva(
  "font-medium leading-180 text-fs-130 text-center overflow-hidden text-ellipsis whitespace-nowrap w-full max-w-full",
  {
    variants: {
      mode: {
        [Modes.Light]: "text-slate-900",
        [Modes.Dark]: "text-slate-900",
      },
    },
    defaultVariants: {
      mode: Modes.Light,
    },
  },
);

export const chipCaptionClass = cva(
  "font-medium leading-140 text-3xs text-center w-full whitespace-pre-wrap",
  {
    variants: {
      mode: {
        [Modes.Light]: "text-slate-500",
        [Modes.Dark]: "text-slate-500",
      },
    },
    defaultVariants: {
      mode: Modes.Light,
    },
  },
);

export const starRatingClass = cva("flex gap-2 items-start self-stretch", {
  variants: {
    mode: {
      [Modes.Light]: "",
      [Modes.Dark]: "",
    },
  },
  defaultVariants: {
    mode: Modes.Light,
  },
});

export const starClass = cva(
  "flex w-440 h-440 items-center justify-center aspect-square cursor-pointer transition-colors shrink-0",
  {
    variants: {
      mode: {
        [Modes.Light]: "",
        [Modes.Dark]: "",
      },
      filled: {
        true: "",
        false: "",
      },
    },
    defaultVariants: {
      mode: Modes.Light,
      filled: false,
    },
  },
);

export const npsRatingClass = cva("w-full", {
  variants: {
    mode: {
      [Modes.Light]: "",
      [Modes.Dark]: "",
    },
  },
  defaultVariants: {
    mode: Modes.Light,
  },
});

export const npsChipClass = cva(
  "flex items-center justify-center rounded-xl border border-solid w-440 h-440 font-medium leading-200 text-fs-150 transition-colors cursor-pointer",
  {
    variants: {
      mode: {
        [Modes.Light]: "text-slate-900 hover:border-brand-blue-300",
        [Modes.Dark]: "text-white hover:border-brand-blue-300",
      },
      selected: {
        true: "",
        false: "",
      },
      npsColor: {
        red: "",
        amber: "",
        green: "",
        none: "",
      },
    },
    defaultVariants: {
      mode: Modes.Light,
      selected: false,
    },
    compoundVariants: [
      {
        mode: Modes.Light,
        selected: false,
        npsColor: "red",
        class: "bg-white border-slate-200",
      },
      {
        mode: Modes.Light,
        selected: true,
        npsColor: "red",
        class: "bg-red-600 border-0 text-white shadow-[0_0_0_2px_#FFC9C9]",
      },
      {
        mode: Modes.Dark,
        selected: false,
        npsColor: "red",
        class: "bg-slate-900 border-slate-700",
      },
      {
        mode: Modes.Dark,
        selected: true,
        npsColor: "red",
        class: "bg-red-600 border-0 text-white shadow-[0_0_0_2px_#FFC9C9]",
      },
      {
        mode: Modes.Light,
        selected: false,
        npsColor: "amber",
        class: "bg-white border-slate-200",
      },
      {
        mode: Modes.Light,
        selected: true,
        npsColor: "amber",
        class: "bg-amber-500 border-0 text-white shadow-[0_0_0_2px_#FEE685]",
      },
      {
        mode: Modes.Dark,
        selected: false,
        npsColor: "amber",
        class: "bg-slate-900 border-slate-700",
      },
      {
        mode: Modes.Dark,
        selected: true,
        npsColor: "amber",
        class: "bg-amber-500 border-0 text-white shadow-[0_0_0_2px_#FEE685]",
      },
      {
        mode: Modes.Light,
        selected: false,
        npsColor: "green",
        class: "bg-white border-slate-200",
      },
      {
        mode: Modes.Light,
        selected: true,
        npsColor: "green",
        class: "bg-green-700 border-0 text-white shadow-[0_0_0_2px_#B9F8CF]",
      },
      {
        mode: Modes.Dark,
        selected: false,
        npsColor: "green",
        class: "bg-slate-900 border-slate-700",
      },
      {
        mode: Modes.Dark,
        selected: true,
        npsColor: "green",
        class: "bg-green-700 border-0 text-white shadow-[0_0_0_2px_#B9F8CF]",
      },
      // None (fallback - no color)
      {
        mode: Modes.Light,
        selected: false,
        npsColor: "none",
        class: "bg-white border-slate-200",
      },
      {
        mode: Modes.Light,
        selected: true,
        npsColor: "none",
        class: "bg-brand-blue-25 border-brand-blue-300",
      },
      {
        mode: Modes.Dark,
        selected: false,
        npsColor: "none",
        class: "bg-slate-900 border-slate-600",
      },
      {
        mode: Modes.Dark,
        selected: true,
        npsColor: "none",
        class: "bg-brand-blue-25 border-brand-blue-300",
      },
    ],
  },
);
