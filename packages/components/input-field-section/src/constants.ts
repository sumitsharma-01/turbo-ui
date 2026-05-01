/* istanbul ignore file */

export const INPUT_TYPES = {
  SINGLE_LINE: "inputField",
  SHORT_ANSWER: "textarea",
} as const;

export type InputType = (typeof INPUT_TYPES)[keyof typeof INPUT_TYPES];
