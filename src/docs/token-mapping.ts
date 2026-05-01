/**
 * Token Mapping - Designer to Tailwind Convention
 * Maps designer token names to Tailwind naming convention
 * Consolidated from token-jsons directory for documentation purposes
 */

type DesignerTokenName = 
  | "lego-font-size-80" | "lego-font-size-90" | "lego-font-size-100" | "lego-font-size-120"
  | "lego-font-size-140" | "lego-font-size-160" | "lego-font-size-180" | "lego-font-size-210"
  | "lego-font-size-240" | "lego-font-size-280" | "lego-font-size-320" | "lego-font-size-360"
  | "lego-font-size-420" | "lego-font-size-480" | "lego-font-size-550" | "lego-font-size-640"
  | "lego-font-size-730" | "lego-font-size-840" | "lego-font-size-960";

type TailwindFontSizeName = 
  | '4xs' | '3xs' | '2xs' | 'xs' | 'sm' | 'base' | 'lg' | 'xl'
  | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | '9xl'
  | '10xl' | '11xl' | '12xl';

type DesignerWeightName = 'regular' | 'medium' | 'semibold' | 'bold';
type TailwindWeightName = 'normal' | 'medium' | 'semibold' | 'bold';

// Add color mapping types
type PrimitiveColorName = 
  | "brand-blue" | "green" | "amber" | "race-flame" | "red" | "stone" | "neutral" 
  | "slate" | "sunbrust-yellow" | "sky-surge" | "cool-mint" | "light-blue" 
  | "pop-purple" | "drive-pink" | "cream-beige" | "orange" | "mint-green" 
  | "white" | "white-alpha";

type ColorShade = 
  | "25" | "50" | "100" | "200" | "250" | "300" | "400" | "500" | "600" 
  | "700" | "800" | "900" | "950" | "0" | "10" | "20" | "30" | "40" 
  | "60" | "70" | "80" | "90";

type SemanticColorCategory = 
  | "surface" | "icon" | "text" | "feedback";

type SemanticColorVariant = 
  | "brand-primary" | "brand-secondary" | "brand-tertiary" | "brand-subtle"
  | "primary" | "secondary" | "tertiary" | "subtle" 
  | "accent-primary" | "accent-secondary" | "accent-tertiary"
  | "warning" | "success" | "error" | "info" | "inverse";

type ColorState = 
  | "rest" | "hover" | "focus" | "active" | "pressed" | "disabled" | "readonly";

// Designer token to Tailwind size mapping
const designerToTailwindMapping: Record<DesignerTokenName, TailwindFontSizeName> = {
  "lego-font-size-80": "4xs",     // 8px
  "lego-font-size-90": "3xs",     // 9px
  "lego-font-size-100": "2xs",    // 10px
  "lego-font-size-120": "xs",     // 12px
  "lego-font-size-140": "sm",     // 14px
  "lego-font-size-160": "base",   // 16px
  "lego-font-size-180": "lg",     // 18px
  "lego-font-size-210": "xl",     // 21px
  "lego-font-size-240": "2xl",    // 24px
  "lego-font-size-280": "3xl",    // 28px
  "lego-font-size-320": "4xl",    // 32px
  "lego-font-size-360": "5xl",    // 36px
  "lego-font-size-420": "6xl",    // 42px
  "lego-font-size-480": "7xl",    // 48px
  "lego-font-size-550": "8xl",    // 55px
  "lego-font-size-640": "9xl",    // 64px
  "lego-font-size-730": "10xl",   // 73px
  "lego-font-size-840": "11xl",   // 84px
  "lego-font-size-960": "12xl"    // 96px
};

// Reverse mapping - Tailwind to designer tokens
const tailwindToDesignerMapping: Record<TailwindFontSizeName, DesignerTokenName> = Object.fromEntries(
  Object.entries(designerToTailwindMapping).map(([key, value]) => [value, key])
) as Record<TailwindFontSizeName, DesignerTokenName>;

// Designer weight to Tailwind weight mapping
const designerWeightToTailwindMapping: Record<DesignerWeightName, TailwindWeightName> = {
  "regular": "normal",    // 400
  "medium": "medium",     // 500
  "semibold": "semibold", // 600
  "bold": "bold"          // 700
};

// Full token mapping (includes weight variations)
const fullTokenMapping: Record<string, string> = {};

Object.keys(designerToTailwindMapping).forEach(designerSize => {
  const tailwindSize = designerToTailwindMapping[designerSize as DesignerTokenName];
  
  Object.keys(designerWeightToTailwindMapping).forEach(designerWeight => {
    const tailwindWeight = designerWeightToTailwindMapping[designerWeight as DesignerWeightName];
    const designerToken = `${designerSize}/${designerWeight}`;
    const tailwindToken = `${tailwindSize}-${tailwindWeight}`;
    
    fullTokenMapping[designerToken] = tailwindToken;
  });
});

// Color mappings from primitive.json and semantic.json
const primitiveColorToTailwindMapping: Record<string, string> = {
  // Primitive colors to Tailwind class names
  "Brand Blue": "brand-blue",
  "Green": "green", 
  "Amber": "amber",
  "Race flame": "race-flame",
  "Red": "red",
  "Stone": "stone",
  "Neutral": "neutral",
  "Slate": "slate",
  "Sunbrust yellow": "sunbrust-yellow",
  "Sky surge": "sky-surge",
  "Cool mint": "cool-mint",
  "Light blue": "light-blue",
  "Pop purple": "pop-purple",
  "Drive Pink": "drive-pink",
  "Cream Beige": "cream-beige",
  "Orange": "orange",
  "Mint green": "mint-green",
  "White": "white"
};

const semanticColorMappings = {
  // Surface Colors - Basic
  'lego-color-surface-light-rest': { primitive: "White.500", tailwind: "bg-white-500" },
  'lego-color-surface-dark-rest': { primitive: "Slate.950", tailwind: "bg-slate-950" },

  // Surface Colors - Brand Primary
  'lego-color-surface-brand-primary-rest': { primitive: "Brand Blue.300", tailwind: "bg-brand-blue-300" },
  'lego-color-surface-brand-primary-hover': { primitive: "Brand Blue.400", tailwind: "bg-brand-blue-400" },
  'lego-color-surface-brand-primary-focus': { primitive: "Brand Blue.100", tailwind: "bg-brand-blue-100" },
  'lego-color-surface-brand-primary-active': { primitive: "Brand Blue.400", tailwind: "bg-brand-blue-400" },
  'lego-color-surface-brand-primary-readonly': { primitive: "Brand Blue.200", tailwind: "bg-brand-blue-200" },
  'lego-color-surface-brand-primary-pressed': { primitive: "Brand Blue.500", tailwind: "bg-brand-blue-500" },
  'lego-color-surface-brand-primary-disabled': { primitive: "Brand Blue.200", tailwind: "bg-brand-blue-200" },

  // Surface Colors - Brand Secondary
  'lego-color-surface-brand-secondary-rest': { primitive: "Brand Blue.100", tailwind: "bg-brand-blue-100" },
  'lego-color-surface-brand-secondary-hover': { primitive: "Brand Blue.200", tailwind: "bg-brand-blue-200" },
  'lego-color-surface-brand-secondary-focus': { primitive: "Brand Blue.100", tailwind: "bg-brand-blue-100" },
  'lego-color-surface-brand-secondary-active': { primitive: "Brand Blue.300", tailwind: "bg-brand-blue-300" },
  'lego-color-surface-brand-secondary-readonly': { primitive: "Brand Blue.100", tailwind: "bg-brand-blue-100" },
  'lego-color-surface-brand-secondary-pressed': { primitive: "Brand Blue.200", tailwind: "bg-brand-blue-200" },
  'lego-color-surface-brand-secondary-disabled': { primitive: "Brand Blue.50", tailwind: "bg-brand-blue-50" },

  // Surface Colors - Brand Tertiary
  'lego-color-surface-brand-tertiary-rest': { primitive: "Brand Blue.50", tailwind: "bg-brand-blue-50" },
  'lego-color-surface-brand-tertiary-hover': { primitive: "Brand Blue.100", tailwind: "bg-brand-blue-100" },
  'lego-color-surface-brand-tertiary-pressed': { primitive: "Brand Blue.100", tailwind: "bg-brand-blue-100" },

  // Surface Colors - Brand Subtle
  'lego-color-surface-brand-subtle-rest': { primitive: "Brand Blue.25", tailwind: "bg-brand-blue-25" },
  'lego-color-surface-brand-subtle-hover': { primitive: "Brand Blue.50", tailwind: "bg-brand-blue-50" },
  'lego-color-surface-brand-subtle-pressed': { primitive: "Brand Blue.50", tailwind: "bg-brand-blue-50" },

  // Surface Colors - Primary
  'lego-color-surface-primary-rest': { primitive: "Slate.300", tailwind: "bg-slate-300" },
  'lego-color-surface-primary-hover': { primitive: "Slate.400", tailwind: "bg-slate-400" },
  'lego-color-surface-primary-focus': { primitive: "Slate.300", tailwind: "bg-slate-300" },
  'lego-color-surface-primary-active': { primitive: "Slate.500", tailwind: "bg-slate-500" },
  'lego-color-surface-primary-readonly': { primitive: "Slate.200", tailwind: "bg-slate-200" },
  'lego-color-surface-primary-pressed': { primitive: "Slate.500", tailwind: "bg-slate-500" },
  'lego-color-surface-primary-disabled': { primitive: "Slate.200", tailwind: "bg-slate-200" },

  // Surface Colors - Secondary
  'lego-color-surface-secondary-rest': { primitive: "Slate.200", tailwind: "bg-slate-200" },
  'lego-color-surface-secondary-hover': { primitive: "Slate.300", tailwind: "bg-slate-300" },
  'lego-color-surface-secondary-focus': { primitive: "Slate.200", tailwind: "bg-slate-200" },
  'lego-color-surface-secondary-active': { primitive: "Slate.600", tailwind: "bg-slate-600" },
  'lego-color-surface-secondary-readonly': { primitive: "Slate.100", tailwind: "bg-slate-100" },
  'lego-color-surface-secondary-pressed': { primitive: "Slate.500", tailwind: "bg-slate-500" },
  'lego-color-surface-secondary-disabled': { primitive: "Slate.100", tailwind: "bg-slate-100" },

  // Surface Colors - Tertiary
  'lego-color-surface-tertiary-rest': { primitive: "Slate.100", tailwind: "bg-slate-100" },
  'lego-color-surface-tertiary-hover': { primitive: "Slate.200", tailwind: "bg-slate-200" },
  'lego-color-surface-tertiary-focus': { primitive: "Slate.100", tailwind: "bg-slate-100" },
  'lego-color-surface-tertiary-active': { primitive: "Slate.500", tailwind: "bg-slate-500" },
  'lego-color-surface-tertiary-readonly': { primitive: "Slate.50", tailwind: "bg-slate-50" },
  'lego-color-surface-tertiary-pressed': { primitive: "Slate.300", tailwind: "bg-slate-300" },
  'lego-color-surface-tertiary-disabled': { primitive: "Slate.50", tailwind: "bg-slate-50" },

  // Surface Colors - Subtle
  'lego-color-surface-subtle-rest': { primitive: "Slate.50", tailwind: "bg-slate-50" },
  'lego-color-surface-subtle-hover': { primitive: "Slate.100", tailwind: "bg-slate-100" },
  'lego-color-surface-subtle-focus': { primitive: "Slate.50", tailwind: "bg-slate-50" },
  'lego-color-surface-subtle-active': { primitive: "Slate.600", tailwind: "bg-slate-600" },
  'lego-color-surface-subtle-readonly': { primitive: "Slate.100", tailwind: "bg-slate-100" },
  'lego-color-surface-subtle-pressed': { primitive: "Slate.200", tailwind: "bg-slate-200" },
  'lego-color-surface-subtle-disabled': { primitive: "Slate.100", tailwind: "bg-slate-100" },

  // Surface Colors - Accent Primary
  'lego-color-surface-accent-primary-mintgreen-rest': { primitive: "Mint green.500", tailwind: "bg-mint-green-500" },
  'lego-color-surface-accent-primary-mintgreen-hover': { primitive: "Mint green.600", tailwind: "bg-mint-green-600" },
  'lego-color-surface-accent-primary-mintgreen-disabled': { primitive: "Mint green.200", tailwind: "bg-mint-green-200" },
  'lego-color-surface-accent-primary-skysurge-rest': { primitive: "Sky surge.500", tailwind: "bg-sky-surge-500" },
  'lego-color-surface-accent-primary-skysurge-hover': { primitive: "Sky surge.600", tailwind: "bg-sky-surge-600" },
  'lego-color-surface-accent-primary-skysurge-disabled': { primitive: "Sky surge.200", tailwind: "bg-sky-surge-200" },
  'lego-color-surface-accent-primary-drivepink-rest': { primitive: "Drive Pink.500", tailwind: "bg-drive-pink-500" },
  'lego-color-surface-accent-primary-drivepink-hover': { primitive: "Drive Pink.600", tailwind: "bg-drive-pink-600" },
  'lego-color-surface-accent-primary-drivepink-disabled': { primitive: "Drive Pink.200", tailwind: "bg-drive-pink-200" },
  'lego-color-surface-accent-primary-creambeige-rest': { primitive: "Cream Beige.500", tailwind: "bg-cream-beige-500" },
  'lego-color-surface-accent-primary-creambeige-hover': { primitive: "Cream Beige.600", tailwind: "bg-cream-beige-600" },
  'lego-color-surface-accent-primary-creambeige-disabled': { primitive: "Cream Beige.200", tailwind: "bg-cream-beige-200" },
  'lego-color-surface-accent-primary-poppurple-rest': { primitive: "Pop purple.500", tailwind: "bg-pop-purple-500" },
  'lego-color-surface-accent-primary-poppurple-hover': { primitive: "Pop purple.600", tailwind: "bg-pop-purple-600" },
  'lego-color-surface-accent-primary-poppurple-disabled': { primitive: "Pop purple.200", tailwind: "bg-pop-purple-200" },
  'lego-color-surface-accent-primary-orange-rest': { primitive: "Orange.500", tailwind: "bg-orange-500" },
  'lego-color-surface-accent-primary-orange-hover': { primitive: "Orange.600", tailwind: "bg-orange-600" },
  'lego-color-surface-accent-primary-orange-disabled': { primitive: "Orange.200", tailwind: "bg-orange-200" },

  // Surface Colors - Accent Secondary
  'lego-color-surface-accent-secondary-mintgreen-rest': { primitive: "Mint green.200", tailwind: "bg-mint-green-200" },
  'lego-color-surface-accent-secondary-mintgreen-hover': { primitive: "Mint green.300", tailwind: "bg-mint-green-300" },
  'lego-color-surface-accent-secondary-mintgreen-disabled': { primitive: "Mint green.100", tailwind: "bg-mint-green-100" },
  'lego-color-surface-accent-secondary-skysurge-rest': { primitive: "Sky surge.200", tailwind: "bg-sky-surge-200" },
  'lego-color-surface-accent-secondary-skysurge-hover': { primitive: "Sky surge.300", tailwind: "bg-sky-surge-300" },
  'lego-color-surface-accent-secondary-skysurge-disabled': { primitive: "Sky surge.100", tailwind: "bg-sky-surge-100" },
  'lego-color-surface-accent-secondary-drivepink-rest': { primitive: "Drive Pink.200", tailwind: "bg-drive-pink-200" },
  'lego-color-surface-accent-secondary-drivepink-hover': { primitive: "Drive Pink.300", tailwind: "bg-drive-pink-300" },
  'lego-color-surface-accent-secondary-drivepink-disabled': { primitive: "Drive Pink.100", tailwind: "bg-drive-pink-100" },
  'lego-color-surface-accent-secondary-creambeige-rest': { primitive: "Cream Beige.200", tailwind: "bg-cream-beige-200" },
  'lego-color-surface-accent-secondary-creambeige-hover': { primitive: "Cream Beige.300", tailwind: "bg-cream-beige-300" },
  'lego-color-surface-accent-secondary-creambeige-disabled': { primitive: "Cream Beige.100", tailwind: "bg-cream-beige-100" },
  'lego-color-surface-accent-secondary-poppurple-rest': { primitive: "Pop purple.200", tailwind: "bg-pop-purple-200" },
  'lego-color-surface-accent-secondary-poppurple-hover': { primitive: "Pop purple.300", tailwind: "bg-pop-purple-300" },
  'lego-color-surface-accent-secondary-poppurple-disabled': { primitive: "Pop purple.100", tailwind: "bg-pop-purple-100" },
  'lego-color-surface-accent-secondary-orange-rest': { primitive: "Orange.200", tailwind: "bg-orange-200" },
  'lego-color-surface-accent-secondary-orange-hover': { primitive: "Orange.300", tailwind: "bg-orange-300" },
  'lego-color-surface-accent-secondary-orange-disabled': { primitive: "Orange.100", tailwind: "bg-orange-100" },

  // Surface Colors - Accent Tertiary
  'lego-color-surface-accent-tertiary-mintgreen-rest': { primitive: "Mint green.50", tailwind: "bg-mint-green-50" },
  'lego-color-surface-accent-tertiary-mintgreen-hover': { primitive: "Mint green.200", tailwind: "bg-mint-green-200" },
  'lego-color-surface-accent-tertiary-mintgreen-disabled': { primitive: "Mint green.100", tailwind: "bg-mint-green-100" },
  'lego-color-surface-accent-tertiary-skysurge-rest': { primitive: "Sky surge.50", tailwind: "bg-sky-surge-50" },
  'lego-color-surface-accent-tertiary-skysurge-hover': { primitive: "Sky surge.200", tailwind: "bg-sky-surge-200" },
  'lego-color-surface-accent-tertiary-skysurge-disabled': { primitive: "Sky surge.100", tailwind: "bg-sky-surge-100" },
  'lego-color-surface-accent-tertiary-drivepink-rest': { primitive: "Drive Pink.50", tailwind: "bg-drive-pink-50" },
  'lego-color-surface-accent-tertiary-drivepink-hover': { primitive: "Drive Pink.200", tailwind: "bg-drive-pink-200" },
  'lego-color-surface-accent-tertiary-drivepink-disabled': { primitive: "Drive Pink.100", tailwind: "bg-drive-pink-100" },
  'lego-color-surface-accent-tertiary-creambeige-rest': { primitive: "Cream Beige.50", tailwind: "bg-cream-beige-50" },
  'lego-color-surface-accent-tertiary-creambeige-hover': { primitive: "Cream Beige.200", tailwind: "bg-cream-beige-200" },
  'lego-color-surface-accent-tertiary-creambeige-disabled': { primitive: "Cream Beige.100", tailwind: "bg-cream-beige-100" },
  'lego-color-surface-accent-tertiary-poppurple-rest': { primitive: "Pop purple.50", tailwind: "bg-pop-purple-50" },
  'lego-color-surface-accent-tertiary-poppurple-hover': { primitive: "Pop purple.200", tailwind: "bg-pop-purple-200" },
  'lego-color-surface-accent-tertiary-poppurple-disabled': { primitive: "Pop purple.100", tailwind: "bg-pop-purple-100" },
  'lego-color-surface-accent-tertiary-orange-rest': { primitive: "Orange.50", tailwind: "bg-orange-50" },
  'lego-color-surface-accent-tertiary-orange-hover': { primitive: "Orange.200", tailwind: "bg-orange-200" },
  'lego-color-surface-accent-tertiary-orange-disabled': { primitive: "Orange.100", tailwind: "bg-orange-100" },

  // Icon Colors - Brand Primary
  'lego-color-icon-brand-primary-rest': { primitive: "Brand Blue.300", tailwind: "text-brand-blue-300" },
  'lego-color-icon-brand-primary-hover': { primitive: "Brand Blue.400", tailwind: "text-brand-blue-400" },
  'lego-color-icon-brand-primary-focus': { primitive: "Brand Blue.200", tailwind: "text-brand-blue-200" },
  'lego-color-icon-brand-primary-active': { primitive: "Brand Blue.500", tailwind: "text-brand-blue-500" },
  'lego-color-icon-brand-primary-readonly': { primitive: "Brand Blue.200", tailwind: "text-brand-blue-200" },
  'lego-color-icon-brand-primary-pressed': { primitive: "Brand Blue.500", tailwind: "text-brand-blue-500" },
  'lego-color-icon-brand-primary-disabled': { primitive: "Brand Blue.250", tailwind: "text-brand-blue-250" },

  // Icon Colors - Brand Secondary
  'lego-color-icon-brand-secondary-rest': { primitive: "Brand Blue.200", tailwind: "text-brand-blue-200" },
  'lego-color-icon-brand-secondary-hover': { primitive: "Brand Blue.300", tailwind: "text-brand-blue-300" },
  'lego-color-icon-brand-secondary-focus': { primitive: "Brand Blue.200", tailwind: "text-brand-blue-200" },
  'lego-color-icon-brand-secondary-active': { primitive: "Brand Blue.300", tailwind: "text-brand-blue-300" },
  'lego-color-icon-brand-secondary-readonly': { primitive: "Brand Blue.100", tailwind: "text-brand-blue-100" },
  'lego-color-icon-brand-secondary-pressed': { primitive: "Brand Blue.400", tailwind: "text-brand-blue-400" },
  'lego-color-icon-brand-secondary-disabled': { primitive: "Brand Blue.100", tailwind: "text-brand-blue-100" },

  // Icon Colors - Primary
  'lego-color-icon-primary-rest': { primitive: "Slate.900", tailwind: "text-slate-900" },
  'lego-color-icon-primary-hover': { primitive: "Slate.700", tailwind: "text-slate-700" },
  'lego-color-icon-primary-focus': { primitive: "Slate.900", tailwind: "text-slate-900" },
  'lego-color-icon-primary-active': { primitive: "Slate.950", tailwind: "text-slate-950" },
  'lego-color-icon-primary-readonly': { primitive: "Slate.400", tailwind: "text-slate-400" },
  'lego-color-icon-primary-pressed': { primitive: "Slate.950", tailwind: "text-slate-950" },
  'lego-color-icon-primary-disabled': { primitive: "Slate.400", tailwind: "text-slate-400" },

  // Icon Colors - Secondary
  'lego-color-icon-secondary-rest': { primitive: "Slate.500", tailwind: "text-slate-500" },
  'lego-color-icon-secondary-hover': { primitive: "Slate.400", tailwind: "text-slate-400" },
  'lego-color-icon-secondary-focus': { primitive: "Slate.500", tailwind: "text-slate-500" },
  'lego-color-icon-secondary-active': { primitive: "Slate.600", tailwind: "text-slate-600" },
  'lego-color-icon-secondary-readonly': { primitive: "Slate.300", tailwind: "text-slate-300" },
  'lego-color-icon-secondary-pressed': { primitive: "Slate.600", tailwind: "text-slate-600" },
  'lego-color-icon-secondary-disabled': { primitive: "Slate.300", tailwind: "text-slate-300" },

  // Icon Colors - Tertiary
  'lego-color-icon-tertiary-rest': { primitive: "Slate.400", tailwind: "text-slate-400" },
  'lego-color-icon-tertiary-hover': { primitive: "Slate.500", tailwind: "text-slate-500" },
  'lego-color-icon-tertiary-focus': { primitive: "Slate.400", tailwind: "text-slate-400" },
  'lego-color-icon-tertiary-active': { primitive: "Slate.500", tailwind: "text-slate-500" },
  'lego-color-icon-tertiary-readonly': { primitive: "Slate.200", tailwind: "text-slate-200" },
  'lego-color-icon-tertiary-pressed': { primitive: "Slate.500", tailwind: "text-slate-500" },
  'lego-color-icon-tertiary-disabled': { primitive: "Slate.200", tailwind: "text-slate-200" },

  // Icon Colors - Accent Primary
  'lego-color-icon-accent-primary-mintgreen-rest': { primitive: "Mint green.700", tailwind: "text-mint-green-700" },
  'lego-color-icon-accent-primary-mintgreen-hover': { primitive: "Mint green.800", tailwind: "text-mint-green-800" },
  'lego-color-icon-accent-primary-mintgreen-disabled': { primitive: "Mint green.300", tailwind: "text-mint-green-300" },
  'lego-color-icon-accent-primary-skysurge-rest': { primitive: "Sky surge.700", tailwind: "text-sky-surge-700" },
  'lego-color-icon-accent-primary-skysurge-hover': { primitive: "Sky surge.800", tailwind: "text-sky-surge-800" },
  'lego-color-icon-accent-primary-skysurge-disabled': { primitive: "Sky surge.300", tailwind: "text-sky-surge-300" },
  'lego-color-icon-accent-primary-drivepink-rest': { primitive: "Drive Pink.700", tailwind: "text-drive-pink-700" },
  'lego-color-icon-accent-primary-drivepink-hover': { primitive: "Drive Pink.800", tailwind: "text-drive-pink-800" },
  'lego-color-icon-accent-primary-drivepink-disabled': { primitive: "Drive Pink.300", tailwind: "text-drive-pink-300" },
  'lego-color-icon-accent-primary-creambeige-rest': { primitive: "Cream Beige.700", tailwind: "text-cream-beige-700" },
  'lego-color-icon-accent-primary-creambeige-hover': { primitive: "Cream Beige.800", tailwind: "text-cream-beige-800" },
  'lego-color-icon-accent-primary-creambeige-disabled': { primitive: "Cream Beige.300", tailwind: "text-cream-beige-300" },
  'lego-color-icon-accent-primary-poppurple-rest': { primitive: "Pop purple.700", tailwind: "text-pop-purple-700" },
  'lego-color-icon-accent-primary-poppurple-hover': { primitive: "Pop purple.800", tailwind: "text-pop-purple-800" },
  'lego-color-icon-accent-primary-poppurple-disabled': { primitive: "Pop purple.300", tailwind: "text-pop-purple-300" },
  'lego-color-icon-accent-primary-orange-rest': { primitive: "Orange.700", tailwind: "text-orange-700" },
  'lego-color-icon-accent-primary-orange-hover': { primitive: "Orange.800", tailwind: "text-orange-800" },
  'lego-color-icon-accent-primary-orange-disabled': { primitive: "Orange.300", tailwind: "text-orange-300" },

  // Icon Colors - Accent Secondary
  'lego-color-icon-accent-secondary-mintgreen-rest': { primitive: "Mint green.400", tailwind: "text-mint-green-400" },
  'lego-color-icon-accent-secondary-mintgreen-hover': { primitive: "Mint green.500", tailwind: "text-mint-green-500" },
  'lego-color-icon-accent-secondary-mintgreen-disabled': { primitive: "Mint green.200", tailwind: "text-mint-green-200" },
  'lego-color-icon-accent-secondary-skysurge-rest': { primitive: "Sky surge.400", tailwind: "text-sky-surge-400" },
  'lego-color-icon-accent-secondary-skysurge-hover': { primitive: "Sky surge.500", tailwind: "text-sky-surge-500" },
  'lego-color-icon-accent-secondary-skysurge-disabled': { primitive: "Sky surge.200", tailwind: "text-sky-surge-200" },
  'lego-color-icon-accent-secondary-drivepink-rest': { primitive: "Drive Pink.400", tailwind: "text-drive-pink-400" },
  'lego-color-icon-accent-secondary-drivepink-hover': { primitive: "Drive Pink.500", tailwind: "text-drive-pink-500" },
  'lego-color-icon-accent-secondary-drivepink-disabled': { primitive: "Drive Pink.200", tailwind: "text-drive-pink-200" },
  'lego-color-icon-accent-secondary-creambeige-rest': { primitive: "Cream Beige.400", tailwind: "text-cream-beige-400" },
  'lego-color-icon-accent-secondary-creambeige-hover': { primitive: "Cream Beige.500", tailwind: "text-cream-beige-500" },
  'lego-color-icon-accent-secondary-creambeige-disabled': { primitive: "Cream Beige.200", tailwind: "text-cream-beige-200" },
  'lego-color-icon-accent-secondary-poppurple-rest': { primitive: "Pop purple.400", tailwind: "text-pop-purple-400" },
  'lego-color-icon-accent-secondary-poppurple-hover': { primitive: "Pop purple.500", tailwind: "text-pop-purple-500" },
  'lego-color-icon-accent-secondary-poppurple-disabled': { primitive: "Pop purple.200", tailwind: "text-pop-purple-200" },
  'lego-color-icon-accent-secondary-orange-rest': { primitive: "Orange.400", tailwind: "text-orange-400" },
  'lego-color-icon-accent-secondary-orange-hover': { primitive: "Orange.500", tailwind: "text-orange-500" },
  'lego-color-icon-accent-secondary-orange-disabled': { primitive: "Orange.200", tailwind: "text-orange-200" },

  // Icon Colors - Accent Tertiary
  'lego-color-icon-accent-tertiary-mintgreen-rest': { primitive: "Mint green.300", tailwind: "text-mint-green-300" },
  'lego-color-icon-accent-tertiary-mintgreen-hover': { primitive: "Mint green.400", tailwind: "text-mint-green-400" },
  'lego-color-icon-accent-tertiary-mintgreen-disabled': { primitive: "Mint green.200", tailwind: "text-mint-green-200" },
  'lego-color-icon-accent-tertiary-skysurge-rest': { primitive: "Sky surge.300", tailwind: "text-sky-surge-300" },
  'lego-color-icon-accent-tertiary-skysurge-hover': { primitive: "Sky surge.400", tailwind: "text-sky-surge-400" },
  'lego-color-icon-accent-tertiary-skysurge-disabled': { primitive: "Sky surge.200", tailwind: "text-sky-surge-200" },
  'lego-color-icon-accent-tertiary-drivepink-rest': { primitive: "Drive Pink.300", tailwind: "text-drive-pink-300" },
  'lego-color-icon-accent-tertiary-drivepink-hover': { primitive: "Drive Pink.400", tailwind: "text-drive-pink-400" },
  'lego-color-icon-accent-tertiary-drivepink-disabled': { primitive: "Drive Pink.200", tailwind: "text-drive-pink-200" },
  'lego-color-icon-accent-tertiary-creambeige-rest': { primitive: "Cream Beige.300", tailwind: "text-cream-beige-300" },
  'lego-color-icon-accent-tertiary-creambeige-hover': { primitive: "Cream Beige.400", tailwind: "text-cream-beige-400" },
  'lego-color-icon-accent-tertiary-creambeige-disabled': { primitive: "Cream Beige.200", tailwind: "text-cream-beige-200" },
  'lego-color-icon-accent-tertiary-poppurple-rest': { primitive: "Pop purple.300", tailwind: "text-pop-purple-300" },
  'lego-color-icon-accent-tertiary-poppurple-hover': { primitive: "Pop purple.400", tailwind: "text-pop-purple-400" },
  'lego-color-icon-accent-tertiary-poppurple-disabled': { primitive: "Pop purple.200", tailwind: "text-pop-purple-200" },
  'lego-color-icon-accent-tertiary-orange-rest': { primitive: "Orange.300", tailwind: "text-orange-300" },
  'lego-color-icon-accent-tertiary-orange-hover': { primitive: "Orange.400", tailwind: "text-orange-400" },
  'lego-color-icon-accent-tertiary-orange-disabled': { primitive: "Orange.200", tailwind: "text-orange-200" },

  // Icon Colors - Inverse
  'lego-color-icon-inverse-light-rest': { primitive: "White.500", tailwind: "text-white-500" },

  // Text Colors - Brand Primary
  'lego-color-text-brand-primary-rest': { primitive: "Brand Blue.300", tailwind: "text-brand-blue-300" },
  'lego-color-text-brand-primary-hover': { primitive: "Brand Blue.400", tailwind: "text-brand-blue-400" },
  'lego-color-text-brand-primary-focus': { primitive: "Brand Blue.300", tailwind: "text-brand-blue-300" },
  'lego-color-text-brand-primary-active': { primitive: "Brand Blue.400", tailwind: "text-brand-blue-400" },
  'lego-color-text-brand-primary-readonly': { primitive: "Brand Blue.200", tailwind: "text-brand-blue-200" },
  'lego-color-text-brand-primary-pressed': { primitive: "Brand Blue.500", tailwind: "text-brand-blue-500" },
  'lego-color-text-brand-primary-disabled': { primitive: "Brand Blue.250", tailwind: "text-brand-blue-250" },

  // Text Colors - Brand Secondary
  'lego-color-text-brand-secondary-rest': { primitive: "Brand Blue.200", tailwind: "text-brand-blue-200" },
  'lego-color-text-brand-secondary-hover': { primitive: "Brand Blue.300", tailwind: "text-brand-blue-300" },
  'lego-color-text-brand-secondary-focus': { primitive: "Brand Blue.200", tailwind: "text-brand-blue-200" },
  'lego-color-text-brand-secondary-active': { primitive: "Brand Blue.300", tailwind: "text-brand-blue-300" },
  'lego-color-text-brand-secondary-readonly': { primitive: "Brand Blue.100", tailwind: "text-brand-blue-100" },
  'lego-color-text-brand-secondary-pressed': { primitive: "Brand Blue.400", tailwind: "text-brand-blue-400" },
  'lego-color-text-brand-secondary-disabled': { primitive: "Brand Blue.100", tailwind: "text-brand-blue-100" },

  // Text Colors - Primary
  'lego-color-text-primary-rest': { primitive: "Slate.900", tailwind: "text-slate-900" },
  'lego-color-text-primary-hover': { primitive: "Slate.700", tailwind: "text-slate-700" },
  'lego-color-text-primary-focus': { primitive: "Slate.900", tailwind: "text-slate-900" },
  'lego-color-text-primary-active': { primitive: "Slate.950", tailwind: "text-slate-950" },
  'lego-color-text-primary-readonly': { primitive: "Slate.400", tailwind: "text-slate-400" },
  'lego-color-text-primary-pressed': { primitive: "Slate.700", tailwind: "text-slate-700" },
  'lego-color-text-primary-disabled': { primitive: "Slate.400", tailwind: "text-slate-400" },

  // Text Colors - Secondary
  'lego-color-text-secondary-rest': { primitive: "Slate.500", tailwind: "text-slate-500" },
  'lego-color-text-secondary-hover': { primitive: "Slate.400", tailwind: "text-slate-400" },
  'lego-color-text-secondary-focus': { primitive: "Slate.200", tailwind: "text-slate-200" },
  'lego-color-text-secondary-active': { primitive: "Slate.600", tailwind: "text-slate-600" },
  'lego-color-text-secondary-readonly': { primitive: "Slate.300", tailwind: "text-slate-300" },
  'lego-color-text-secondary-pressed': { primitive: "Slate.600", tailwind: "text-slate-600" },
  'lego-color-text-secondary-disabled': { primitive: "Slate.300", tailwind: "text-slate-300" },

  // Text Colors - Tertiary
  'lego-color-text-tertiary-rest': { primitive: "Slate.400", tailwind: "text-slate-400" },
  'lego-color-text-tertiary-hover': { primitive: "Slate.500", tailwind: "text-slate-500" },
  'lego-color-text-tertiary-focus': { primitive: "Slate.400", tailwind: "text-slate-400" },
  'lego-color-text-tertiary-active': { primitive: "Slate.500", tailwind: "text-slate-500" },
  'lego-color-text-tertiary-readonly': { primitive: "Slate.200", tailwind: "text-slate-200" },
  'lego-color-text-tertiary-pressed': { primitive: "Slate.500", tailwind: "text-slate-500" },
  'lego-color-text-tertiary-disabled': { primitive: "Slate.200", tailwind: "text-slate-200" },

  // Text Colors - Accent Primary
  'lego-color-text-accent-primary-mintgreen-rest': { primitive: "Mint green.900", tailwind: "text-mint-green-900" },
  'lego-color-text-accent-primary-mintgreen-hover': { primitive: "Mint green.800", tailwind: "text-mint-green-800" },
  'lego-color-text-accent-primary-mintgreen-disabled': { primitive: "Mint green.600", tailwind: "text-mint-green-600" },
  'lego-color-text-accent-primary-skysurge-rest': { primitive: "Sky surge.900", tailwind: "text-sky-surge-900" },
  'lego-color-text-accent-primary-skysurge-hover': { primitive: "Sky surge.800", tailwind: "text-sky-surge-800" },
  'lego-color-text-accent-primary-skysurge-disabled': { primitive: "Sky surge.600", tailwind: "text-sky-surge-600" },
  'lego-color-text-accent-primary-drivepink-rest': { primitive: "Drive Pink.700", tailwind: "text-drive-pink-700" },
  'lego-color-text-accent-primary-drivepink-hover': { primitive: "Drive Pink.800", tailwind: "text-drive-pink-800" },
  'lego-color-text-accent-primary-drivepink-disabled': { primitive: "Drive Pink.600", tailwind: "text-drive-pink-600" },
  'lego-color-text-accent-primary-creambeige-rest': { primitive: "Cream Beige.900", tailwind: "text-cream-beige-900" },
  'lego-color-text-accent-primary-creambeige-hover': { primitive: "Cream Beige.800", tailwind: "text-cream-beige-800" },
  'lego-color-text-accent-primary-creambeige-disabled': { primitive: "Cream Beige.600", tailwind: "text-cream-beige-600" },
  'lego-color-text-accent-primary-poppurple-rest': { primitive: "Pop purple.900", tailwind: "text-pop-purple-900" },
  'lego-color-text-accent-primary-poppurple-hover': { primitive: "Pop purple.800", tailwind: "text-pop-purple-800" },
  'lego-color-text-accent-primary-poppurple-disabled': { primitive: "Pop purple.600", tailwind: "text-pop-purple-600" },
  'lego-color-text-accent-primary-orange-rest': { primitive: "Orange.900", tailwind: "text-orange-900" },
  'lego-color-text-accent-primary-orange-hover': { primitive: "Orange.800", tailwind: "text-orange-800" },
  'lego-color-text-accent-primary-orange-disabled': { primitive: "Orange.600", tailwind: "text-orange-600" },

  // Text Colors - Accent Secondary
  'lego-color-text-accent-secondary-mintgreen-rest': { primitive: "Mint green.700", tailwind: "text-mint-green-700" },
  'lego-color-text-accent-secondary-mintgreen-hover': { primitive: "Mint green.600", tailwind: "text-mint-green-600" },
  'lego-color-text-accent-secondary-mintgreen-disabled': { primitive: "Mint green.500", tailwind: "text-mint-green-500" },
  'lego-color-text-accent-secondary-skysurge-rest': { primitive: "Sky surge.400", tailwind: "text-sky-surge-400" },
  'lego-color-text-accent-secondary-skysurge-hover': { primitive: "Sky surge.500", tailwind: "text-sky-surge-500" },
  'lego-color-text-accent-secondary-skysurge-disabled': { primitive: "Sky surge.200", tailwind: "text-sky-surge-200" },
  'lego-color-text-accent-secondary-drivepink-rest': { primitive: "Drive Pink.400", tailwind: "text-drive-pink-400" },
  'lego-color-text-accent-secondary-drivepink-hover': { primitive: "Drive Pink.500", tailwind: "text-drive-pink-500" },
  'lego-color-text-accent-secondary-drivepink-disabled': { primitive: "Drive Pink.200", tailwind: "text-drive-pink-200" },
  'lego-color-text-accent-secondary-creambeige-rest': { primitive: "Cream Beige.400", tailwind: "text-cream-beige-400" },
  'lego-color-text-accent-secondary-creambeige-hover': { primitive: "Cream Beige.500", tailwind: "text-cream-beige-500" },
  'lego-color-text-accent-secondary-creambeige-disabled': { primitive: "Cream Beige.200", tailwind: "text-cream-beige-200" },
  'lego-color-text-accent-secondary-poppurple-rest': { primitive: "Pop purple.400", tailwind: "text-pop-purple-400" },
  'lego-color-text-accent-secondary-poppurple-hover': { primitive: "Pop purple.500", tailwind: "text-pop-purple-500" },
  'lego-color-text-accent-secondary-poppurple-disabled': { primitive: "Pop purple.200", tailwind: "text-pop-purple-200" },
  'lego-color-text-accent-secondary-orange-rest': { primitive: "Orange.400", tailwind: "text-orange-400" },
  'lego-color-text-accent-secondary-orange-hover': { primitive: "Orange.500", tailwind: "text-orange-500" },
  'lego-color-text-accent-secondary-orange-disabled': { primitive: "Orange.200", tailwind: "text-orange-200" },

  // Text Colors - Accent Tertiary
  'lego-color-text-accent-tertiary-mintgreen-rest': { primitive: "Mint green.300", tailwind: "text-mint-green-300" },
  'lego-color-text-accent-tertiary-mintgreen-hover': { primitive: "Mint green.400", tailwind: "text-mint-green-400" },
  'lego-color-text-accent-tertiary-mintgreen-disabled': { primitive: "Mint green.200", tailwind: "text-mint-green-200" },
  'lego-color-text-accent-tertiary-skysurge-rest': { primitive: "Sky surge.300", tailwind: "text-sky-surge-300" },
  'lego-color-text-accent-tertiary-skysurge-hover': { primitive: "Sky surge.400", tailwind: "text-sky-surge-400" },
  'lego-color-text-accent-tertiary-skysurge-disabled': { primitive: "Sky surge.200", tailwind: "text-sky-surge-200" },
  'lego-color-text-accent-tertiary-drivepink-rest': { primitive: "Drive Pink.300", tailwind: "text-drive-pink-300" },
  'lego-color-text-accent-tertiary-drivepink-hover': { primitive: "Drive Pink.400", tailwind: "text-drive-pink-400" },
  'lego-color-text-accent-tertiary-drivepink-disabled': { primitive: "Drive Pink.200", tailwind: "text-drive-pink-200" },
  'lego-color-text-accent-tertiary-creambeige-rest': { primitive: "Cream Beige.300", tailwind: "text-cream-beige-300" },
  'lego-color-text-accent-tertiary-creambeige-hover': { primitive: "Cream Beige.400", tailwind: "text-cream-beige-400" },
  'lego-color-text-accent-tertiary-creambeige-disabled': { primitive: "Cream Beige.200", tailwind: "text-cream-beige-200" },
  'lego-color-text-accent-tertiary-poppurple-rest': { primitive: "Pop purple.300", tailwind: "text-pop-purple-300" },
  'lego-color-text-accent-tertiary-poppurple-hover': { primitive: "Pop purple.400", tailwind: "text-pop-purple-400" },
  'lego-color-text-accent-tertiary-poppurple-disabled': { primitive: "Pop purple.200", tailwind: "text-pop-purple-200" },
  'lego-color-text-accent-tertiary-orange-rest': { primitive: "Orange.300", tailwind: "text-orange-300" },
  'lego-color-text-accent-tertiary-orange-hover': { primitive: "Orange.400", tailwind: "text-orange-400" },
  'lego-color-text-accent-tertiary-orange-disabled': { primitive: "Orange.200", tailwind: "text-orange-200" },

  // Text Colors - Inverse
  'lego-color-text-inverse-rest': { primitive: "White.500", tailwind: "text-white-500" },

  // Feedback Colors - Surface
  'lego-color-feedback-surface-warning-rest': { primitive: "Amber.50", tailwind: "bg-amber-50" },
  'lego-color-feedback-surface-success-rest': { primitive: "Mint green.50", tailwind: "bg-mint-green-50" },
  'lego-color-feedback-surface-error-rest': { primitive: "Race flame.50", tailwind: "bg-race-flame-50" },
  'lego-color-feedback-surface-info-rest': { primitive: "Brand Blue.50", tailwind: "bg-brand-blue-50" },

  // Feedback Colors - Surface Inverse
  'lego-color-feedback-surface-warning-inverse-rest': { primitive: "Amber.500", tailwind: "bg-amber-500" },
  'lego-color-feedback-surface-success-inverse-rest': { primitive: "Mint green.600", tailwind: "bg-mint-green-600" },
  'lego-color-feedback-surface-error-inverse-rest': { primitive: "Red.500", tailwind: "bg-red-500" },
  'lego-color-feedback-surface-info-inverse-rest': { primitive: "Brand Blue.300", tailwind: "bg-brand-blue-300" },

  // Feedback Colors - Text
  'lego-color-feedback-text-warning-rest': { primitive: "Amber.700", tailwind: "text-amber-700" },
  'lego-color-feedback-text-success-rest': { primitive: "Mint green.900", tailwind: "text-mint-green-900" },
  'lego-color-feedback-text-error-rest': { primitive: "Race flame.700", tailwind: "text-race-flame-700" },
  'lego-color-feedback-text-info-rest': { primitive: "Brand Blue.300", tailwind: "text-brand-blue-300" },

  // Feedback Colors - Icon
  'lego-color-feedback-icon-warning-rest': { primitive: "Amber.700", tailwind: "text-amber-700" },
  'lego-color-feedback-icon-success-rest': { primitive: "Mint green.900", tailwind: "text-mint-green-900" },
  'lego-color-feedback-icon-error-rest': { primitive: "Red.700", tailwind: "text-red-700" },
  'lego-color-feedback-icon-info-rest': { primitive: "Brand Blue.300", tailwind: "text-brand-blue-300" },

  // Feedback Colors - Border
  'lego-color-feedback-border-warning-rest': { primitive: "Amber.300", tailwind: "border-amber-300" },
  'lego-color-feedback-border-success-rest': { primitive: "Mint green.300", tailwind: "border-mint-green-300" },
  'lego-color-feedback-border-error-rest': { primitive: "Race flame.300", tailwind: "border-race-flame-300" },
  'lego-color-feedback-border-info-rest': { primitive: "Brand Blue.250", tailwind: "border-brand-blue-250" },

  // Base Colors
  'white': { primitive: "White.500", tailwind: "text-white-500" },
  'black': { primitive: "Slate.950", tailwind: "text-slate-950" },

  // Translucent Colors
  'lego-color-surface-alpha-white-10': { primitive: "White.Alpha.0", tailwind: "bg-white-alpha-0" },
  'lego-color-surface-alpha-white-20': { primitive: "White.Alpha.10", tailwind: "bg-white-alpha-10" },
  'lego-color-surface-alpha-white-30': { primitive: "White.Alpha.30", tailwind: "bg-white-alpha-30" },
  'lego-color-surface-alpha-white-40': { primitive: "White.Alpha.40", tailwind: "bg-white-alpha-40" },
  'lego-color-surface-alpha-white-50': { primitive: "White.Alpha.50", tailwind: "bg-white-alpha-50" },
  'lego-color-surface-alpha-white-60': { primitive: "White.Alpha.60", tailwind: "bg-white-alpha-60" },
  'lego-color-surface-alpha-white-70': { primitive: "White.Alpha.70", tailwind: "bg-white-alpha-70" },
  'lego-color-surface-alpha-white-80': { primitive: "White.Alpha.80", tailwind: "bg-white-alpha-80" },
  'lego-color-surface-alpha-white-90': { primitive: "White.Alpha.90", tailwind: "bg-white-alpha-90" },
} as const;

// Color utility functions
const getSemanticColorMapping = (semanticToken: string) => {
  return semanticColorMappings[semanticToken as keyof typeof semanticColorMappings] || null;
};

const getPrimitiveColorTailwind = (primitiveColor: string): string | null => {
  const [colorName, shade] = primitiveColor.split('.');
  const tailwindColorName = primitiveColorToTailwindMapping[colorName];
  
  if (!tailwindColorName) return null;
  
  if (shade) {
    // Handle nested structures like White.Alpha.60
    if (colorName === 'White' && primitiveColor.includes('Alpha')) {
      const alphaShade = primitiveColor.split('.')[2];
      return `${tailwindColorName}-alpha-${alphaShade}`;
    }
    return `${tailwindColorName}-${shade}`;
  }
  
  return tailwindColorName;
};

const getTailwindColorClass = (semanticToken: string, type: 'bg' | 'text' | 'border' = 'bg'): string | null => {
  const mapping = getSemanticColorMapping(semanticToken);
  if (!mapping) return null;
  
  const primitiveClass = getPrimitiveColorTailwind(mapping.primitive);
  if (!primitiveClass) return null;
  
  return `${type}-${primitiveClass}`;
};

// Utility functions
const getDesignerToken = (tailwindSize: TailwindFontSizeName, tailwindWeight: TailwindWeightName = 'normal'): string | null => {
  const designerSize = tailwindToDesignerMapping[tailwindSize];
  const designerWeight = Object.keys(designerWeightToTailwindMapping).find(
    key => designerWeightToTailwindMapping[key as DesignerWeightName] === tailwindWeight
  ) || 'regular';
  
  return designerSize ? `${designerSize}/${designerWeight}` : null;
};

const getTailwindToken = (designerToken: string): string | null => {
  return fullTokenMapping[designerToken] || null;
};

const getTailwindSize = (designerSize: DesignerTokenName): TailwindFontSizeName | null => {
  return designerToTailwindMapping[designerSize] || null;
};

const getDesignerSize = (tailwindSize: TailwindFontSizeName): DesignerTokenName | null => {
  return tailwindToDesignerMapping[tailwindSize] || null;
};

interface TokenMappingUtils {
  getDesignerToken: typeof getDesignerToken;
  getTailwindToken: typeof getTailwindToken;
  getTailwindSize: typeof getTailwindSize;
  getDesignerSize: typeof getDesignerSize;
}

export {
  designerToTailwindMapping,
  tailwindToDesignerMapping,
  designerWeightToTailwindMapping,
  fullTokenMapping,
  primitiveColorToTailwindMapping,
  semanticColorMappings,
  getDesignerToken,
  getTailwindToken,
  getTailwindSize,
  getDesignerSize,
  getSemanticColorMapping,
  getPrimitiveColorTailwind,
  getTailwindColorClass
};

export type {
  DesignerTokenName,
  TailwindFontSizeName,
  DesignerWeightName,
  TailwindWeightName,
  PrimitiveColorName,
  ColorShade,
  SemanticColorCategory,
  SemanticColorVariant,
  ColorState,
  TokenMappingUtils
};

export default {
  designerToTailwind: designerToTailwindMapping,
  tailwindToDesigner: tailwindToDesignerMapping,
  weightMapping: designerWeightToTailwindMapping,
  fullMapping: fullTokenMapping,
  colors: {
    primitive: primitiveColorToTailwindMapping,
    semantic: semanticColorMappings,
    utils: {
      getSemanticColorMapping,
      getPrimitiveColorTailwind,
      getTailwindColorClass
    }
  },
  utils: {
    getDesignerToken,
    getTailwindToken,
    getTailwindSize,
    getDesignerSize
  }
};