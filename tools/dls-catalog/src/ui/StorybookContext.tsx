import { createContext, useContext } from "react";

export interface StorybookConfig {
  localUrl: string;
  deployedUrl: string;
  /** null means no iframe should be shown (cross-origin block would occur) */
  previewUrl: string | null;
  theme: string;
  isAvailable: boolean | null;
}

export const StorybookConfigContext = createContext<StorybookConfig>({
  localUrl: "http://localhost:6006",
  deployedUrl: "https://turbo-ui.qac24svc.dev",
  previewUrl: "https://turbo-ui.qac24svc.dev",
  theme: "cars24",
  isAvailable: null,
});

export function useStorybookConfig(): StorybookConfig {
  return useContext(StorybookConfigContext);
}

export function buildIframeUrl(previewUrl: string, storyId: string, theme: string): string {
  return `${previewUrl}/iframe.html?id=${storyId}&viewMode=story&globals=theme:${theme}`;
}
