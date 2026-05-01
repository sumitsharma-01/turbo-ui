import { cva } from "class-variance-authority";

export const wrapperClass = cva("flex p-120 rounded-2xl bg-white-500");

export const buttonItemClass = cva(
  "flex flex-col gap-40 items-center justify-center",
);

export const labelClass = cva("text-fs-110 font-medium ");
