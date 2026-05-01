import React from "react";

// Arrow Left Icon
export const ArrowLeftIcon: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="21"
    viewBox="0 0 28 21"
    fill="none"
    className={className}
  >
    <path
      d="M4.03553 20.8536C3.84027 21.0488 3.52369 21.0488 3.32843 20.8536L0.146446 17.6716C-0.0488167 17.4763 -0.0488167 17.1597 0.146446 16.9645C0.341709 16.7692 0.658291 16.7692 0.853554 16.9645L3.68198 19.7929L6.51041 16.9645C6.70567 16.7692 7.02225 16.7692 7.21751 16.9645C7.41278 17.1597 7.41278 17.4763 7.21751 17.6716L4.03553 20.8536ZM27.682 0.5V1H9.68198V0.5V0H27.682V0.5ZM3.68198 6.5H4.18198V20.5H3.68198H3.18198V6.5H3.68198ZM9.68198 0.5V1C6.64441 1 4.18198 3.46243 4.18198 6.5H3.68198H3.18198C3.18198 2.91015 6.09213 0 9.68198 0V0.5Z"
      fill="url(#paint0_linear_8948_202)"
    />
    <defs>
      <linearGradient
        id="paint0_linear_8948_202"
        x1="26.0971"
        y1="0.500011"
        x2="-58.5311"
        y2="18.4777"
        gradientUnits="userSpaceOnUse"
      >
        <stop
          stopColor="#C3C3C3"
          style={{ stopColor: "#C3C3C3", stopOpacity: 1 }}
        />
        <stop
          offset="0.447838"
          stopColor="white"
          stopOpacity="0"
          style={{ stopColor: "none", stopOpacity: 0 }}
        />
      </linearGradient>
    </defs>
  </svg>
);

// Laurel Branch Icon (Left)
export const LaurelBranchLeftIcon: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="43"
    height="56"
    viewBox="0 0 43 56"
    fill="none"
    className={className}
  >
    <g filter="url(#filter0_d_8963_206)">
      <path
        d="M20.253 19.9988C23.7268 17.7875 22.1264 14.3745 20.0331 12.5959C17.8075 13.7976 17.3427 16.6338 20.253 19.9988C19.7731 20.6649 19.238 21.6445 18.9245 22.3543C18.4868 19.8065 16.7665 18.2085 14.8749 17.1145C13.4482 20.3834 15.3996 22.5465 18.2972 24.5655C18.1059 25.6073 18.0603 26.6709 18.1454 27.7382C16.9917 25.6404 16.2351 24.5094 12.5707 23.508C12.9801 27.4764 14.5496 28.6657 18.492 29.9014C18.7323 30.9053 19.1991 32.1002 19.6412 33.0741C17.5221 31.1993 15.7276 30.7186 13.381 31.1032C15.6375 35.0608 17.4397 35.4615 20.8947 35.3753C21.5634 36.4065 22.3365 37.393 23.1964 38.3138C21.1305 37.3524 19.1322 37.2082 17.2521 38.6022C20.5543 41.9672 23.2696 41.6788 25.2347 40.2363C24.5127 39.6369 23.8309 38.9933 23.1964 38.3138C22.3365 37.393 21.5634 36.4065 20.8947 35.3753C20.37 34.5662 20.0288 33.928 19.6412 33.0741C19.1991 32.1002 18.7323 30.9053 18.492 29.9014C18.3199 29.1823 18.2028 28.4594 18.1454 27.7382C18.0603 26.6709 18.1059 25.6073 18.2972 24.5655C18.4534 23.7145 18.5657 23.1664 18.9245 22.3543C19.238 21.6445 19.7731 20.6649 20.253 19.9988Z"
        fill="url(#paint0_linear_8963_206)"
      />
      <path
        d="M30.618 43.5055C28.6744 42.7017 26.8535 41.5802 25.2347 40.2363M20.253 19.9988C23.7268 17.7875 22.1264 14.3745 20.0331 12.5959C17.8075 13.7976 17.3427 16.6338 20.253 19.9988ZM20.253 19.9988C19.7731 20.6649 19.238 21.6445 18.9245 22.3543M18.2972 24.5655C15.3996 22.5465 13.4482 20.3834 14.8749 17.1145C16.7665 18.2085 18.4868 19.8065 18.9245 22.3543M18.2972 24.5655C18.4534 23.7145 18.5657 23.1664 18.9245 22.3543M18.2972 24.5655C18.1059 25.6073 18.0603 26.6709 18.1454 27.7382M18.492 29.9014C14.5496 28.6657 12.9801 27.4764 12.5707 23.508C16.2351 24.5094 16.9917 25.6404 18.1454 27.7382M18.492 29.9014C18.3199 29.1823 18.2028 28.4594 18.1454 27.7382M18.492 29.9014C18.7323 30.9053 19.1991 32.1002 19.6412 33.0741M20.8947 35.3753C17.4397 35.4615 15.6375 35.0608 13.381 31.1032C15.7276 30.7186 17.5221 31.1993 19.6412 33.0741M20.8947 35.3753C20.37 34.5662 20.0288 33.928 19.6412 33.0741M20.8947 35.3753C21.5634 36.4065 22.3365 37.393 23.1964 38.3138M25.2347 40.2363C23.2696 41.6788 20.5543 41.9672 17.2521 38.6022C19.1322 37.2082 21.1305 37.3524 23.1964 38.3138M25.2347 40.2363C24.5127 39.6369 23.8309 38.9933 23.1964 38.3138"
        stroke="url(#paint1_linear_8963_206)"
      />
    </g>
    <defs>
      <filter
        id="filter0_d_8963_206"
        x="0"
        y="-3.8147e-06"
        width="42.7183"
        height="55.9406"
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset />
        <feGaussianBlur stdDeviation="6" />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0"
        />
        <feBlend
          mode="normal"
          in2="BackgroundImageFix"
          result="effect1_dropShadow_8963_206"
        />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="effect1_dropShadow_8963_206"
          result="shape"
        />
      </filter>
      <linearGradient
        id="paint0_linear_8963_206"
        x1="24.1324"
        y1="18.2626"
        x2="7.91882"
        y2="23.3054"
        gradientUnits="userSpaceOnUse"
      >
        <stop
          stopColor="#717171"
          style={{ stopColor: "#717171", stopOpacity: 1 }}
        />
        <stop
          offset="0.0932979"
          stopColor="#9E9898"
          style={{ stopColor: "#9E9898", stopOpacity: 1 }}
        />
        <stop
          offset="0.230387"
          stopColor="#D6D6D6"
          style={{ stopColor: "#D6D6D6", stopOpacity: 1 }}
        />
        <stop
          offset="0.678823"
          stopColor="#D6D6D6"
          style={{ stopColor: "#D6D6D6", stopOpacity: 1 }}
        />
        <stop
          offset="0.799224"
          stopColor="#9E9E9E"
          style={{ stopColor: "#9E9E9E", stopOpacity: 1 }}
        />
        <stop
          offset="0.835628"
          stopColor="#9B9B9B"
          style={{ stopColor: "#9B9B9B", stopOpacity: 1 }}
        />
      </linearGradient>
      <linearGradient
        id="paint1_linear_8963_206"
        x1="24.1324"
        y1="18.2626"
        x2="7.91882"
        y2="23.3054"
        gradientUnits="userSpaceOnUse"
      >
        <stop
          stopColor="#717171"
          style={{ stopColor: "#717171", stopOpacity: 1 }}
        />
        <stop
          offset="0.0932979"
          stopColor="#9E9898"
          style={{ stopColor: "#9E9898", stopOpacity: 1 }}
        />
        <stop
          offset="0.230387"
          stopColor="#D6D6D6"
          style={{ stopColor: "#D6D6D6", stopOpacity: 1 }}
        />
        <stop
          offset="0.678823"
          stopColor="#D6D6D6"
          style={{ stopColor: "#D6D6D6", stopOpacity: 1 }}
        />
        <stop
          offset="0.799224"
          stopColor="#9E9E9E"
          style={{ stopColor: "#9E9E9E", stopOpacity: 1 }}
        />
        <stop
          offset="0.835628"
          stopColor="#9B9B9B"
          style={{ stopColor: "#9B9B9B", stopOpacity: 1 }}
        />
      </linearGradient>
    </defs>
  </svg>
);

// Laurel Branch Icon (Right) - mirrored version
export const LaurelBranchRightIcon: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="43"
    height="56"
    viewBox="0 0 43 56"
    fill="none"
    className={className}
    style={{ transform: "scaleX(-1)" }}
  >
    <g filter="url(#filter0_d_8963_206_right)">
      <path
        d="M20.253 19.9988C23.7268 17.7875 22.1264 14.3745 20.0331 12.5959C17.8075 13.7976 17.3427 16.6338 20.253 19.9988C19.7731 20.6649 19.238 21.6445 18.9245 22.3543C18.4868 19.8065 16.7665 18.2085 14.8749 17.1145C13.4482 20.3834 15.3996 22.5465 18.2972 24.5655C18.1059 25.6073 18.0603 26.6709 18.1454 27.7382C16.9917 25.6404 16.2351 24.5094 12.5707 23.508C12.9801 27.4764 14.5496 28.6657 18.492 29.9014C18.7323 30.9053 19.1991 32.1002 19.6412 33.0741C17.5221 31.1993 15.7276 30.7186 13.381 31.1032C15.6375 35.0608 17.4397 35.4615 20.8947 35.3753C21.5634 36.4065 22.3365 37.393 23.1964 38.3138C21.1305 37.3524 19.1322 37.2082 17.2521 38.6022C20.5543 41.9672 23.2696 41.6788 25.2347 40.2363C24.5127 39.6369 23.8309 38.9933 23.1964 38.3138C22.3365 37.393 21.5634 36.4065 20.8947 35.3753C20.37 34.5662 20.0288 33.928 19.6412 33.0741C19.1991 32.1002 18.7323 30.9053 18.492 29.9014C18.3199 29.1823 18.2028 28.4594 18.1454 27.7382C18.0603 26.6709 18.1059 25.6073 18.2972 24.5655C18.4534 23.7145 18.5657 23.1664 18.9245 22.3543C19.238 21.6445 19.7731 20.6649 20.253 19.9988Z"
        fill="url(#paint0_linear_8963_206_right)"
      />
      <path
        d="M30.618 43.5055C28.6744 42.7017 26.8535 41.5802 25.2347 40.2363M20.253 19.9988C23.7268 17.7875 22.1264 14.3745 20.0331 12.5959C17.8075 13.7976 17.3427 16.6338 20.253 19.9988ZM20.253 19.9988C19.7731 20.6649 19.238 21.6445 18.9245 22.3543M18.2972 24.5655C15.3996 22.5465 13.4482 20.3834 14.8749 17.1145C16.7665 18.2085 18.4868 19.8065 18.9245 22.3543M18.2972 24.5655C18.4534 23.7145 18.5657 23.1664 18.9245 22.3543M18.2972 24.5655C18.1059 25.6073 18.0603 26.6709 18.1454 27.7382M18.492 29.9014C14.5496 28.6657 12.9801 27.4764 12.5707 23.508C16.2351 24.5094 16.9917 25.6404 18.1454 27.7382M18.492 29.9014C18.3199 29.1823 18.2028 28.4594 18.1454 27.7382M18.492 29.9014C18.7323 30.9053 19.1991 32.1002 19.6412 33.0741M20.8947 35.3753C17.4397 35.4615 15.6375 35.0608 13.381 31.1032C15.7276 30.7186 17.5221 31.1993 19.6412 33.0741M20.8947 35.3753C20.37 34.5662 20.0288 33.928 19.6412 33.0741M20.8947 35.3753C21.5634 36.4065 22.3365 37.393 23.1964 38.3138M25.2347 40.2363C23.2696 41.6788 20.5543 41.9672 17.2521 38.6022C19.1322 37.2082 21.1305 37.3524 23.1964 38.3138M25.2347 40.2363C24.5127 39.6369 23.8309 38.9933 23.1964 38.3138"
        stroke="url(#paint1_linear_8963_206_right)"
      />
    </g>
    <defs>
      <filter
        id="filter0_d_8963_206_right"
        x="0"
        y="-3.8147e-06"
        width="42.7183"
        height="55.9406"
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset />
        <feGaussianBlur stdDeviation="6" />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0"
        />
        <feBlend
          mode="normal"
          in2="BackgroundImageFix"
          result="effect1_dropShadow_8963_206"
        />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="effect1_dropShadow_8963_206"
          result="shape"
        />
      </filter>
      <linearGradient
        id="paint0_linear_8963_206_right"
        x1="24.1324"
        y1="18.2626"
        x2="7.91882"
        y2="23.3054"
        gradientUnits="userSpaceOnUse"
      >
        <stop
          stopColor="#717171"
          style={{ stopColor: "#717171", stopOpacity: 1 }}
        />
        <stop
          offset="0.0932979"
          stopColor="#9E9898"
          style={{ stopColor: "#9E9898", stopOpacity: 1 }}
        />
        <stop
          offset="0.230387"
          stopColor="#D6D6D6"
          style={{ stopColor: "#D6D6D6", stopOpacity: 1 }}
        />
        <stop
          offset="0.678823"
          stopColor="#D6D6D6"
          style={{ stopColor: "#D6D6D6", stopOpacity: 1 }}
        />
        <stop
          offset="0.799224"
          stopColor="#9E9E9E"
          style={{ stopColor: "#9E9E9E", stopOpacity: 1 }}
        />
        <stop
          offset="0.835628"
          stopColor="#9B9B9B"
          style={{ stopColor: "#9B9B9B", stopOpacity: 1 }}
        />
      </linearGradient>
      <linearGradient
        id="paint1_linear_8963_206_right"
        x1="24.1324"
        y1="18.2626"
        x2="7.91882"
        y2="23.3054"
        gradientUnits="userSpaceOnUse"
      >
        <stop
          stopColor="#717171"
          style={{ stopColor: "#717171", stopOpacity: 1 }}
        />
        <stop
          offset="0.0932979"
          stopColor="#9E9898"
          style={{ stopColor: "#9E9898", stopOpacity: 1 }}
        />
        <stop
          offset="0.230387"
          stopColor="#D6D6D6"
          style={{ stopColor: "#D6D6D6", stopOpacity: 1 }}
        />
        <stop
          offset="0.678823"
          stopColor="#D6D6D6"
          style={{ stopColor: "#D6D6D6", stopOpacity: 1 }}
        />
        <stop
          offset="0.799224"
          stopColor="#9E9E9E"
          style={{ stopColor: "#9E9E9E", stopOpacity: 1 }}
        />
        <stop
          offset="0.835628"
          stopColor="#9B9B9B"
          style={{ stopColor: "#9B9B9B", stopOpacity: 1 }}
        />
      </linearGradient>
    </defs>
  </svg>
);

// Arrow Right Icon
export const ArrowRightIcon: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="21"
    viewBox="0 0 28 21"
    fill="none"
    className={className}
  >
    <path
      d="M23.6464 20.8536C23.8417 21.0488 24.1583 21.0488 24.3536 20.8536L27.5355 17.6716C27.7308 17.4763 27.7308 17.1597 27.5355 16.9645C27.3403 16.7692 27.0237 16.7692 26.8284 16.9645L24 19.7929L21.1716 16.9645C20.9763 16.7692 20.6597 16.7692 20.4645 16.9645C20.2692 17.1597 20.2692 17.4763 20.4645 17.6716L23.6464 20.8536ZM0 0.5V1H18V0.5V0H0V0.5ZM24 6.5H23.5V20.5H24H24.5V6.5H24ZM18 0.5V1C21.0376 1 23.5 3.46243 23.5 6.5H24H24.5C24.5 2.91015 21.5898 0 18 0V0.5Z"
      fill="url(#paint0_linear_8963_211)"
    />
    <defs>
      <linearGradient
        id="paint0_linear_8963_211"
        x1="1.5849"
        y1="0.500011"
        x2="86.2131"
        y2="18.4777"
        gradientUnits="userSpaceOnUse"
      >
        <stop
          stopColor="#C3C3C3"
          style={{ stopColor: "#C3C3C3", stopOpacity: 1 }}
        />
        <stop
          offset="0.447838"
          stopColor="white"
          stopOpacity="0"
          style={{ stopColor: "none", stopOpacity: 0 }}
        />
      </linearGradient>
    </defs>
  </svg>
);
