/* eslint-disable no-invalid-this */
/* eslint-disable consistent-this */

/**
 * Creates a debounced function that delays invoking func until after delay milliseconds 
 * have elapsed since the last time the debounced function was invoked.
 * 
 * @param func The function to debounce
 * @param delay The number of milliseconds to delay
 * @returns Returns the new debounced function
 */
export default (func: (...args: any[]) => any, delay: number) => {
  let debounceTimer: number;
  return function (this: any, ...args: any[]) {
    if (typeof window !== "undefined") {
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => func.apply(this, args), delay);
    }
  };
};
