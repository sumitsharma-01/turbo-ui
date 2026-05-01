export interface CardContentItem {
    title: string;
    subTitle: string;
    price: string;
    image: {
        aspectRatio?: number;
        aspectRatioValue?: string;
        url?: string;
        altText?: string;
    };
}
export interface Savings {
    title: string;
    price: string;
}
export interface MultiComparisonCardProps {
    cardContent: CardContentItem[];
    savings: Savings;
    backgroundGradientColors?: string[];
    className?: string;
}
declare const MultiComparisonCard: ({ cardContent, savings, backgroundGradientColors, className, }: MultiComparisonCardProps) => JSX.Element;
export default MultiComparisonCard;
//# sourceMappingURL=index.d.ts.map