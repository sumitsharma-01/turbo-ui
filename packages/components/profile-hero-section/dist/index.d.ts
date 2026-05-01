import React from "react";
export interface ProfileHeroSectionProps {
    name?: string;
    subtitle?: string;
    imageUrl?: string;
    decorativeImageUrl?: string;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const ProfileHeroSection: React.FC<ProfileHeroSectionProps>;
export default ProfileHeroSection;
//# sourceMappingURL=index.d.ts.map