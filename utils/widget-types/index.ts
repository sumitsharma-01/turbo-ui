export const WIDGET_TYPES = {
    LIST: 'LIST',
    ROOF_TOP_HOMEPAGE_BANNER: "ROOF_TOP_HOMEPAGE_BANNER",
    STATIC_FULL_BLEED_BANNER: "STATIC_FULL_BLEED_BANNER",
    GRID: 'GRID',
    STATIC_PADDED_BANNER: 'STATIC_PADDED_BANNER',
    ROTATING_BANNER: 'ROTATING_BANNER',
    FAQ: 'FAQ',
    SEO_FAQ: 'SEO_FAQ',
    ROTATING_BANNER_SEO: 'ROTATING_BANNER_SEO',
    SNACKBAR: 'SNACKBAR',
    BUTTON: 'BUTTON',
    SLIDER_GRID: 'SLIDER_GRID',
    TABBED_SLIDER_GRID: 'TABBED_SLIDER_GRID',
    ORBIT_WIDGET_CARD: 'ORBIT_WIDGET_CARD',
    CONTEXTUAL_CARDS: 'CONTEXTUAL_CARDS',
    HOMEPAGE_TOP_BANNER: "HOMEPAGE_TOP_BANNER",
    SHOWROOM_CAR_CARDS: "SHOWROOM_CAR_CARDS",
    CAR_CARD_SLIDER: "CAR_CARD_SLIDER",
    SEO_SECTION_STATIC_CONTENT: "SEO_SECTION_STATIC_CONTENT",
    SEO_SECTION_LINK_GROUP: "SEO_SECTION_LINK_GROUP",
    SEO_SECTION_LINK_LIST: "SEO_SECTION_LINK_LIST",
    TESTIMONIAL: "TESTIMONIAL",
    TESTIMONIALS: "TESTIMONIALS",
    STORY_SLIDER: "STORY_SLIDER",
    VIDEO_SLIDER_GRID: "VIDEO_SLIDER_GRID",
    INLINE_STORY: "INLINE_STORY",
    SHOWROOM_LISTING: "SHOWROOM_LISTING",
    NO_DATA_FOUND: "NO_DATA_FOUND",
    DATE_SLOT_SLIDER: "DATE_SLOT_SLIDER",
    TIME_SLOT_LAYOUT: "TIME_SLOT_LAYOUT",
    CAR_HIGHLIGHT_BANNER: "CAR_HIGHLIGHT_BANNER",
    LANDING_PAGE_HEADER_BOTTOM_CENTER_ALIGNED: "LANDING_PAGE_HEADER_BOTTOM_CENTER_ALIGNED",
    HORIZONTAL_COMPARISON_SLIDER_ELITE: "HORIZONTAL_COMPARISON_SLIDER_ELITE",
    VERTICAL_COMPARISON_SLIDER_ELITE: "VERTICAL_COMPARISON_SLIDER_ELITE",
    SEGMENT_TABS: "SEGMENT_TABS",
    PAGINATED_VERTICAL_CONTEXTUAL_CARDS: "PAGINATED_VERTICAL_CONTEXTUAL_CARDS",
    LOAN_CALCULATOR: "LOAN_CALCULATOR",
    INLINE_INFORMATION_BAR: "INLINE_INFORMATION_BAR",
    CAR_STATE_CARD_V2: "CAR_STATE_CARD_V2",
    CHOICE_LIST: "CHOICE_LIST",
    CHOICE_SELECTION: "CHOICE_SELECTION",
    FILE_UPLOAD: "FILE_UPLOAD",
    INPUT_FIELD_SECTION: "INPUT_FIELD_SECTION",
    FEEDBACK_CARD: "FEEDBACK_CARD",
    RATINGS_WIDGET: "RATINGS_WIDGET",
    TIPPING_CARD: "TIPPING_CARD",
    CHALLAN_CART_LIST: "CHALLAN_CART_LIST",
    CHALLAN_CART_CARD: "CHALLAN_CART_CARD",
    ADDON_CARD: "ADDON_CARD",
    GARAGE_HEADER: "GARAGE_HEADER",
    INFO_TILE: "INFO_TILE",
    EXPANDABLE_INFO_TILE: "EXPANDABLE_INFO_TILE",
} as const;

export type ModuleImporter = {
    node: () => Promise<unknown>;
    fallback?: () => Promise<unknown>;
};

// Helper to safely import fallback with build-time resilience. Its added because breaking in CI
const createFallbackImporter = (componentName: string) => {
    return async () => {
        try {
            // Dynamic import path that TypeScript can't resolve at build time
            const fallbackPath = `@cspl/${componentName}/fallback`;
            return await import(/* @vite-ignore */ fallbackPath);
        } catch (error) {
            // Fallback doesn't exist - return null component
            console.warn(`Fallback for ${componentName} not available:`, error);
            return { default: () => null };
        }
    };
};

export const MODULE_IMPORTERS: Partial<Record<keyof typeof WIDGET_TYPES, ModuleImporter>> = {
    [WIDGET_TYPES.LIST]: {
        node: () => import('@cspl/list'),
        fallback: createFallbackImporter('list'),
    },
    [WIDGET_TYPES.ROOF_TOP_HOMEPAGE_BANNER]: {
        node: () => import('@cspl/rooftop-banner'),
    },
    [WIDGET_TYPES.STATIC_FULL_BLEED_BANNER]: {
        node: () => import('@cspl/full-bleed-banner'),
    },
    [WIDGET_TYPES.GRID]: {
        node: () => import('@cspl/grid'),
    },
    [WIDGET_TYPES.STATIC_PADDED_BANNER]: {
        node: () => import('@cspl/single-banner'),
    },
    [WIDGET_TYPES.ROTATING_BANNER]: {
        node: () => import('@cspl/rotating-carousel'),
    },
    [WIDGET_TYPES.FAQ]: {
        node: () => import('@cspl/faq'),
    },
    [WIDGET_TYPES.SEO_FAQ]: {
        node: () => import('@cspl/seo-faq'),
    },
    [WIDGET_TYPES.ROTATING_BANNER_SEO]: {
        node: () => import('@cspl/seo-rotating-carousel'),
    },
    [WIDGET_TYPES.SNACKBAR]: {
        node: () => import('@cspl/snackbar'),
    },
    [WIDGET_TYPES.BUTTON]: {
        node: () => import('@cspl/button'),
    },
    [WIDGET_TYPES.SLIDER_GRID]: {
        node: () => import('@cspl/slider-grid'),
    },
    [WIDGET_TYPES.TABBED_SLIDER_GRID]: {
        node: () => import('@cspl/dynamic-tabbed-slider'),
    },
    [WIDGET_TYPES.ORBIT_WIDGET_CARD]: {
        node: () => import('@cspl/orbit-card'),
    },
    [WIDGET_TYPES.CONTEXTUAL_CARDS]: {
        node: () => import('@cspl/contextual-card-slider'),
    },
    [WIDGET_TYPES.HOMEPAGE_TOP_BANNER]: {
        node: () => import('@cspl/homepage-top-banner'),
    },
    [WIDGET_TYPES.SHOWROOM_CAR_CARDS]: {
        node: () => import('@cspl/showroom-card-slider'),
    },
    [WIDGET_TYPES.CAR_CARD_SLIDER]: {
        node: () => import('@cspl/dynamic-tabbed-slider'),
    },
    [WIDGET_TYPES.SEO_SECTION_STATIC_CONTENT]: {
        node: () => import('@cspl/seo-section-static-text'),
    },
    [WIDGET_TYPES.TESTIMONIAL]: {
        node: () => import('@cspl/testimonial'),
    },
    [WIDGET_TYPES.TESTIMONIALS]: {
        node: () => import('@cspl/testimonial'),
    },
    [WIDGET_TYPES.STORY_SLIDER]: {
        node: () => import('@cspl/story-slider'),
    },
    [WIDGET_TYPES.VIDEO_SLIDER_GRID]: {
        node: () => import('@cspl/video-slider'),
    },
    [WIDGET_TYPES.INLINE_STORY]: {
        node: () => import('@cspl/inline-story'),
    },
    [WIDGET_TYPES.SHOWROOM_LISTING]: {
        node: () => import('@cspl/showroom-listing'),
    },
    [WIDGET_TYPES.SEO_SECTION_LINK_GROUP]: {
        node: () => import("@cspl/seo-section-link-group")
    },
    [WIDGET_TYPES.SEO_SECTION_LINK_LIST]: {
        node: () => import("@cspl/seo-section-link-list")
    },
    [WIDGET_TYPES.NO_DATA_FOUND]: {
        node: () => import('@cspl/no-data-found'),
    },
    [WIDGET_TYPES.DATE_SLOT_SLIDER]: {
        node: () => import('@cspl/date-slot-slider'),
    },
    [WIDGET_TYPES.TIME_SLOT_LAYOUT]: {
        node: () => import('@cspl/time-slot-layout'),
    },
    [WIDGET_TYPES.CAR_HIGHLIGHT_BANNER]: {
        node: () => import('@cspl/car-of-the-day'),
    },
    [WIDGET_TYPES.LANDING_PAGE_HEADER_BOTTOM_CENTER_ALIGNED]: {
        node: () => import('@cspl/stylized-page-banner')
    },
    [WIDGET_TYPES.HORIZONTAL_COMPARISON_SLIDER_ELITE]: {
        node: () => import('@cspl/single-car-comparison-card-slider')
    },
    [WIDGET_TYPES.VERTICAL_COMPARISON_SLIDER_ELITE]: {
        node: () => import('@cspl/multi-comparison-card-slider')
    },
    [WIDGET_TYPES.SEGMENT_TABS]: {
        node: () => import('@cspl/segment-tabs')
    },
    [WIDGET_TYPES.PAGINATED_VERTICAL_CONTEXTUAL_CARDS]: {
        node: () => import('@cspl/paginated-vertical-contextual-cards')
    },
    [WIDGET_TYPES.LOAN_CALCULATOR]: {
        node: () => import('@cspl/loan-calculator')
    },
    [WIDGET_TYPES.INLINE_INFORMATION_BAR]: {
        node: () => import('@cspl/inline-information-bar')
    },
    [WIDGET_TYPES.CAR_STATE_CARD_V2]: {
        node: () => import('@cspl/car-state-card-v2')
    },
    [WIDGET_TYPES.CHOICE_LIST]: {
        node: () => import('@cspl/choice-list')
    },
    [WIDGET_TYPES.CHOICE_SELECTION]: {
        node: () => import('@cspl/choice-selection')
    },
    [WIDGET_TYPES.FILE_UPLOAD]: {
        node: () => import('@cspl/file-upload')
    },
    [WIDGET_TYPES.INPUT_FIELD_SECTION]: {
        node: () => import('@cspl/input-field-section')
    },
    [WIDGET_TYPES.FEEDBACK_CARD]: {
        node: () => import('@cspl/feedback-card')
    },
    [WIDGET_TYPES.RATINGS_WIDGET]: {
        node: () => import('@cspl/ratings-widget')
    },
    [WIDGET_TYPES.TIPPING_CARD]: {
        node: () => import('@cspl/tipping-widget')
    },
    [WIDGET_TYPES.CHALLAN_CART_LIST]: {
        node: () => import('@cspl/challan-cart-list')
    },
    [WIDGET_TYPES.CHALLAN_CART_CARD]: {
        node: () => import('@cspl/challan-cart-card')
    },
    [WIDGET_TYPES.ADDON_CARD]: {
        node: () => import('@cspl/addon-card')
    },
    [WIDGET_TYPES.GARAGE_HEADER]: {
        node: () => import('@cspl/garage-header'),
    },
    [WIDGET_TYPES.INFO_TILE]: {
        node: () => import('@cspl/info-tile'),
    },
    [WIDGET_TYPES.EXPANDABLE_INFO_TILE]: {
        node: () => import('@cspl/expandable-info-tile'),
    },
};

export type WidgetType = keyof typeof WIDGET_TYPES;

export const WIDGET_TYPE_LIST = Object.keys(WIDGET_TYPES) as WidgetType[];
