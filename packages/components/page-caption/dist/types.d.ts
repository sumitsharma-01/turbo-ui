export interface PageCaptionProps {
    /** Title text or HTML string (e.g., "<h1>Title</h1>") */
    title?: string;
    /** Description HTML content */
    description?: string;
    /** Whether description should be collapsible with read more/less */
    isCollapsable?: boolean;
    /** Click handler for read more/less button */
    onReadMoreClick?: () => void;
    /** Optional children to render after the description */
    children?: React.ReactNode;
}
//# sourceMappingURL=types.d.ts.map