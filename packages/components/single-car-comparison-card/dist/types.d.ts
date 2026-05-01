export interface ColumnData {
    heading: string;
    p1Subheading: string;
    p1Heading: string;
    p2Subheading: string;
    p2Heading: string;
    p3Subheading: string;
    p3Heading: string;
    conclusion: string;
    type?: "bad" | "good";
}
export interface cardArray {
    data: string;
}
export interface ImageData {
    aspectRatio?: number;
    aspectRatioValue?: string;
    imageUrl?: string;
    altText?: string;
}
export interface ComparisonData {
    title: string;
    price: string;
}
export interface ValueData {
    title: string;
    value: string;
}
export interface FinalPriceData {
    icon?: string;
    color?: string;
    value: string;
}
export interface CardContentData {
    title: string;
    finalPrice: FinalPriceData;
    values: ValueData[];
    type?: "bad" | "good";
}
export interface SingleCarComparisonCardProps {
    /** Car image URL */
    imageUrl?: string;
    /** Alt text for car image */
    imageAlt?: string;
    /** Column data for comparison */
    columns?: ColumnData[];
    /** Additional CSS classes */
    className?: string;
    /** Background gradient colors (optional) */
    backgroundGradientColors?: string[];
    cardContent: CardContentData[];
    comparison: ComparisonData;
    description: string;
    image: ImageData;
    title: string;
}
//# sourceMappingURL=types.d.ts.map