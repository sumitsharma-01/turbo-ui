import React from "react";
export interface AnimatedSearchPlaceholderProps {
    fixed: string;
    animated: string[];
    theme?: "light" | "dark" | "sticky";
    animationConfig?: {
        typingSpeed?: number;
        pauseDuration?: number;
        clearingSpeed?: number;
    };
    resetKey?: string | number;
}
declare const AnimatedSearchPlaceholder: React.FC<AnimatedSearchPlaceholderProps>;
export default AnimatedSearchPlaceholder;
//# sourceMappingURL=animated-search-placeholder.d.ts.map