import { useEffect } from "react";
import { getDeviceType } from "../device-type";

export function usePreventScroll(active: boolean) {
  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    const html = document.documentElement;
    const body = document.body;
    if (active) {
      const { type: deviceType = "Mobile" } = getDeviceType() || {};
      const isMobile = deviceType === "Mobile";
      if (isMobile) {
        html.style.overflow = "visible";
      }
      body.style.overflow = "hidden";
    }
    return () => {
      html.style.overflow = "";
      body.style.overflow = "";
    }
  }, [active]);
}