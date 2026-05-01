export type Media = {
    url?: string;
    type?: string;
    alt?: string;
    fallbackUrl?: string;
    id?: string;
};
export type InputType = "phone" | "email";
export type CountryCode = {
    code: string;
    /** URL to the flag image (for colorful flags) */
    flagUrl?: string;
    dialCode: string;
};
export interface InputConfig {
    type: InputType;
    value?: string;
    label?: string;
    placeholder?: string;
    error?: boolean;
    errorText?: string;
    countryCode?: CountryCode;
    onCountryCodeChange?: (countryCode: CountryCode) => void;
    /** Custom validation function - if not provided, uses internal validation based on country */
    validate?: (value: string, countryCode?: CountryCode) => {
        valid: boolean;
        message?: string;
    };
    /** Enable/disable country selector for phone inputs */
    enableCountrySelector?: boolean;
}
export interface CheckboxConfig {
    title: string;
    checked?: boolean;
    linkText?: string;
    linkUrl?: string;
}
export type ButtonVariant = "primary" | "secondary" | "tertiary";
export interface ButtonCTA {
    title: string;
    variant?: ButtonVariant;
    disabled?: boolean;
    isLoading?: boolean;
    loadingText?: string;
}
export interface LoginScreenData {
    phone?: string;
    email?: string;
    countryCode?: CountryCode;
    checkboxChecked?: boolean;
}
export type SocialProvider = "truecaller" | "google" | "facebook" | "apple";
export interface SocialButton {
    provider: SocialProvider;
    leftIcon?: Media;
    text?: string;
    onClick: () => void;
}
export interface LoginScreen {
    input: InputConfig;
    checkbox?: CheckboxConfig;
    button: ButtonCTA;
    showOr?: boolean;
    socialButtons?: SocialButton[];
    onSubmit: (data: LoginScreenData) => void;
    onChange?: (data: LoginScreenData) => void;
}
export interface OTPScreenData {
    otp: string;
}
export interface OTPScreen {
    /** Number of OTP digits (default: 4, can be 6) */
    digits?: 4 | 6;
    /** Contact identifier (email or phone) to show in message */
    contactIdentifier?: string;
    /** Retry timer in seconds */
    retryTimer?: number;
    /** Error state */
    error?: boolean;
    /** Error message */
    errorText?: string;
    /** Verify button configuration */
    button: ButtonCTA;
    /** OTP submission handler */
    onSubmit: (data: OTPScreenData) => void;
    /** Retry OTP handler */
    onRetry?: () => void;
    /** Change handler for OTP input */
    onChange?: (otp: string) => void;
}
export interface LoginProps {
    /** Modal open state */
    isOpen: boolean;
    /** Close modal handler */
    onClose: () => void;
    /** Title displayed at the top of login screen */
    title: string;
    /** Login screen configuration */
    loginScreen: LoginScreen;
    /** Optional OTP screen configuration */
    otpScreen?: OTPScreen;
    /** Optional title for OTP screen (defaults to same as login title) */
    otpTitle?: string;
    /** Optional banner image */
    bannerImage?: Media;
    /** Optional terms and conditions text (supports React nodes with links) */
    termsText?: React.ReactNode;
    /** Optional custom className */
    className?: string;
    /** Optional modal width (defaults to 720px) */
    width?: string;
    /** Optional controlled screen state ("login" | "otp") */
    screen?: "login" | "otp";
    /** Optional handler for screen changes */
    onScreenChange?: (screen: "login" | "otp") => void;
    /** Prevent background scroll when modal is open (default: true) */
    preventScroll?: boolean;
    /** Optional custom image loader for the banner image */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    /** Callback when the login modal content comes into view - fires once */
    onLoginModalViewed?: () => void;
    /** Threshold for modal InView observer (0-1, default: 0.5) */
    modalInViewThreshold?: number;
}
//# sourceMappingURL=types.d.ts.map