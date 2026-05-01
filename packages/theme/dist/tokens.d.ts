export declare const colors: {
    [x: string]: string;
};
export declare const spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
};
export declare const sizes: {
    [x: string]: string;
};
export declare const borderWidth: {
    [x: string]: string;
};
export declare const borderRadius: {
    [x: string]: string;
};
export declare const opacity: {
    [x: string]: string;
};
export declare const fontSize: Record<string, string>;
export declare const fontWeight: Record<import("./font-tokens").TailwindFontWeightName, number>;
export declare const keyframes: {
    "fade-in": {
        "0%": {
            opacity: string;
        };
        "100%": {
            opacity: string;
        };
    };
    "fade-out": {
        "0%": {
            opacity: string;
        };
        "100%": {
            opacity: string;
        };
    };
    "slide-up": {
        "0%": {
            transform: string;
        };
        "100%": {
            transform: string;
        };
    };
    "slide-down": {
        "0%": {
            transform: string;
        };
        "100%": {
            transform: string;
        };
    };
    "scale-in": {
        "0%": {
            transform: string;
            opacity: string;
        };
        "100%": {
            transform: string;
            opacity: string;
        };
    };
};
export declare const animations: {
    "fade-in": string;
    "fade-out": string;
    "slide-up": string;
    "slide-down": string;
    "scale-in": string;
};
export * from "./font-tokens";
export * from "./design-tokens";
export * from "./semantic-tokens";
export type ColorsType = typeof colors;
export type SpacingType = typeof spacing;
export type SizesType = typeof sizes;
export type BorderWidthType = typeof borderWidth;
export type BorderRadiusType = typeof borderRadius;
export type OpacityType = typeof opacity;
export type FontSizeType = typeof fontSize;
export type FontWeightType = typeof fontWeight;
export type KeyframesType = typeof keyframes;
export type AnimationsType = typeof animations;
declare const tokens: {
    colors: {
        [x: string]: string;
    };
    spacing: {
        xs: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
    };
    sizes: {
        [x: string]: string;
    };
    borderWidth: {
        [x: string]: string;
    };
    borderRadius: {
        [x: string]: string;
    };
    opacity: {
        [x: string]: string;
    };
    fontSize: Record<string, string>;
    fontWeight: Record<import("./font-tokens").TailwindFontWeightName, number>;
    keyframes: {
        "fade-in": {
            "0%": {
                opacity: string;
            };
            "100%": {
                opacity: string;
            };
        };
        "fade-out": {
            "0%": {
                opacity: string;
            };
            "100%": {
                opacity: string;
            };
        };
        "slide-up": {
            "0%": {
                transform: string;
            };
            "100%": {
                transform: string;
            };
        };
        "slide-down": {
            "0%": {
                transform: string;
            };
            "100%": {
                transform: string;
            };
        };
        "scale-in": {
            "0%": {
                transform: string;
                opacity: string;
            };
            "100%": {
                transform: string;
                opacity: string;
            };
        };
    };
    animations: {
        "fade-in": string;
        "fade-out": string;
        "slide-up": string;
        "slide-down": string;
        "scale-in": string;
    };
    designTokens: {
        spacing: {
            readonly none: {
                readonly value: "0";
                readonly type: "spacing";
            };
            readonly "10": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "20": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "40": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "60": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "80": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "100": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "110": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "120": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "140": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "160": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "180": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "190": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "200": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "240": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "260": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "280": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "300": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "320": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "336": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "340": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "360": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "380": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "400": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "420": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "440": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "460": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "480": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "500": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "520": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "540": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "560": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "600": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "780": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "840": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "860": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "2400": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "1620": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "660": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "680": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "700": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "720": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "760": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "800": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "880": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "900": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "920": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "1000": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "1200": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "1260": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "1400": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "1420": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "1440": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "1800": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "2020": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "2880": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "4040": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "5050": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "8000": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "9000": {
                readonly value: string;
                readonly type: "spacing";
            };
            readonly "1040": {
                readonly value: string;
                readonly type: "spacing";
            };
        };
        borderWidth: {
            readonly none: {
                readonly value: "0";
                readonly type: "borderWidth";
            };
            readonly hairline: {
                readonly value: string;
                readonly type: "borderWidth";
            };
            readonly subtle: {
                readonly value: string;
                readonly type: "borderWidth";
            };
            readonly "1": {
                readonly value: string;
                readonly type: "borderWidth";
            };
            readonly "2": {
                readonly value: string;
                readonly type: "borderWidth";
            };
            readonly "4": {
                readonly value: string;
                readonly type: "borderWidth";
            };
            readonly "6": {
                readonly value: string;
                readonly type: "borderWidth";
            };
            readonly "8": {
                readonly value: string;
                readonly type: "borderWidth";
            };
            readonly "10": {
                readonly value: string;
                readonly type: "borderWidth";
            };
        };
        borderRadius: {
            readonly none: {
                readonly value: "0";
                readonly type: "radius";
            };
            readonly "20": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "40": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "60": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "80": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "90": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "100": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "110": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "120": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "140": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "160": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "180": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "200": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "240": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "260": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "280": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "300": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly "320": {
                readonly value: string;
                readonly type: "radius";
            };
            readonly full: {
                readonly value: "9999px";
                readonly type: "radius";
            };
        };
        sizes: {
            readonly none: {
                readonly value: "0";
                readonly type: "size";
            };
            readonly "40": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "80": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "120": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "160": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "200": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "240": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "280": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "320": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "336": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "354": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "360": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "400": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "440": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "480": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "520": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "560": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "600": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "620": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "640": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "660": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "680": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "700": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "720": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "760": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "780": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "800": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "840": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "880": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "920": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "1000": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "1040": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "1200": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "1260": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "1340": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "1400": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "1420": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "1440": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "1800": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "1620": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "2020": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "2880": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "4040": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "5050": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "8000": {
                readonly value: string;
                readonly type: "size";
            };
            readonly "9000": {
                readonly value: string;
                readonly type: "size";
            };
        };
        opacity: {
            readonly "0": {
                readonly value: "0";
                readonly type: "opacity";
            };
            readonly "10": {
                readonly value: "0.1";
                readonly type: "opacity";
            };
            readonly "20": {
                readonly value: "0.2";
                readonly type: "opacity";
            };
            readonly "30": {
                readonly value: "0.3";
                readonly type: "opacity";
            };
            readonly "40": {
                readonly value: "0.4";
                readonly type: "opacity";
            };
            readonly "50": {
                readonly value: "0.5";
                readonly type: "opacity";
            };
            readonly "60": {
                readonly value: "0.6";
                readonly type: "opacity";
            };
            readonly "70": {
                readonly value: "0.7";
                readonly type: "opacity";
            };
            readonly "80": {
                readonly value: "0.8";
                readonly type: "opacity";
            };
            readonly "90": {
                readonly value: "0.9";
                readonly type: "opacity";
            };
            readonly "95": {
                readonly value: "0.95";
                readonly type: "opacity";
            };
        };
        colors: {
            "brand-blue": {
                "25": string;
                "50": string;
                "100": string;
                "200": string;
                "250": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
            };
            green: {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
                "950": string;
            };
            amber: {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
                "950": string;
            };
            "race-flame": {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
            };
            red: {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
                "950": string;
            };
            stone: {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
                "950": string;
            };
            neutral: {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
                "950": string;
            };
            slate: {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
                "950": string;
            };
            "sunbrust-yellow": {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
            };
            "sky-surge": {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
            };
            "cool-mint": {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
            };
            "light-blue": {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
            };
            "pop-purple": {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
            };
            "drive-pink": {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
            };
            "cream-beige": {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
            };
            orange: {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
            };
            "mint-green": {
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "700": string;
                "800": string;
                "900": string;
            };
            white: {
                "500": string;
            };
            "white-alpha": {
                "0": string;
                "10": string;
                "20": string;
                "30": string;
                "40": string;
                "50": string;
                "60": string;
                "70": string;
                "80": string;
                "90": string;
            };
            "lego-violet": {
                "200": string;
                "500": string;
            };
            "bright-blue": {
                "100": string;
                "200": string;
                "500": string;
            };
            grey: {
                "500": string;
            };
            carsinfo: {
                "25": string;
                "50": string;
                "100": string;
                "200": string;
                "250": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
                "800": string;
                "900": string;
            };
            vehicleinfo: {
                "25": string;
                "50": string;
                "100": string;
                "200": string;
                "300": string;
                "400": string;
                "500": string;
                "600": string;
            };
        };
    };
};
export default tokens;
//# sourceMappingURL=tokens.d.ts.map