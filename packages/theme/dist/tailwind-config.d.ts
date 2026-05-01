import type { Config } from "tailwindcss";
/**
 * Creates a Tailwind CSS configuration with design tokens
 * @param options Configuration options for customizing the theme
 * @returns Complete Tailwind CSS configuration object
 */
export declare function createTailwindConfig(options?: {
    content?: string[];
    darkMode?: Config["darkMode"];
    additionalPlugins?: Config["plugins"];
}): Config;
/**
 * Default Tailwind configuration using design tokens
 */
export declare const tailwindConfig: Config;
export default tailwindConfig;
//# sourceMappingURL=tailwind-config.d.ts.map