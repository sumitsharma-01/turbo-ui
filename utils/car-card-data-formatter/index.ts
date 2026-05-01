/* eslint-disable complexity */
/* eslint-disable max-statements */

// Utility function to add separator to string (like RTO codes)
function addSeparator(str: string | undefined, separator = "-"): string {
  if (typeof str !== "string" || str.length <= 2) return str || "";
  return str.slice(0, 2) + separator + str.slice(2);
}

// Utility function to get ordinal suffix
function ordinalSuffix(num: number | string): string {
  const n = typeof num === "string" ? parseInt(num, 10) : num;
  if (isNaN(n)) return "";
  
  const suffix = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (suffix[(v - 20) % 10] || suffix[v] || suffix[0]);
}

// Enhanced price formatting utility
// Enhanced price formatting utility
function formatPriceToShort(
  price: number,
  options: {
    digits?: number;
    currencySymbol?: boolean;
    ignoreZero?: boolean;
  } = {}
): string {
  const {
    digits = 2,
    currencySymbol = true,
    ignoreZero = false, // keep trailing zeros by default
  } = options;

  if (price == null || isNaN(price) || price <= 0) {
    return "";
  }

  let priceValue: string;
  let unit: string;

  if (price >= 1e7) {
    // Crores
    priceValue = (price / 1e7).toFixed(digits);
    unit = "Crore";
  } else {
    // Always show in lakhs (even if < 1L)
    priceValue = (price / 1e5).toFixed(digits);
    unit = "lakh";
  }

  if (ignoreZero) {
    priceValue = priceValue.replace(/\.0+$|(\.[0-9]*[1-9])0+$/, "$1");
  }

  return `${currencySymbol ? "₹" : ""}${priceValue} ${unit}`;
}

// Car card data formatter interface
interface CarCardFormatterParams {
  year?: string | number;
  carName?: string;
  variant?: string;
  odometer?: string | { display?: string; value?: string | number };
  ownership?: string | number;
  fuelType?: string;
  cityRto?: string;
  listingPrice?: string | number;
  originalPrice?: string | number;
  discountData?: {
    discount?: number;
    discountText?: string;
  };
  emiDetails?: {
    displayText?: string;
    notAvailableText?: string;
  };
  address?: {
    locality?: string;
    icon?: string;
  };
  businessTag?: {
    label?: string;
    display?: string;
    subCategory?: {
      label?: string;
      key?: string;
      display?: string;
      color?: string;
    };
  };
  carTag?: {
    key?: string;
    displayText?: string;
    badgeVariant?: string;
    badgeType?: string;
  };
  listingImage?: {
    url?: string;
    uri?: string;
    bgRemovedUri?: string;
    alt?: string;
    loading?: string;
  };
}

interface FormattedCarCardData {
  displayYear: string;
  displayOdometer: string;
  displayOwnership: string;
  displayListingPrice: string;
  displayOriginalPrice: string;
  displayEmiDetails: string;
  displayFuelType: string;
  displayCityRto: string;
  displayCarName: string;
  displayVariant: string;
  displayBusinessTag: string;
  displayAddress: string | undefined;
  imageUrl: string;
  specifications: Array<{ label: string }>;
}

/**
 * Formats car card data into display-ready values
 * This utility function processes raw car data and returns formatted strings
 * ready for display in the CarCard component
 */
export const formatCarCardData = (params: CarCardFormatterParams): FormattedCarCardData => {
  const {
    year = "",
    carName = "",
    variant = "",
    odometer,
    ownership,
    fuelType = "",
    cityRto,
    listingPrice = 0,
    originalPrice = 0,
    emiDetails,
    address,
    listingImage,
    businessTag,
  } = params;

  // Format year
  const displayYear = typeof year === "number" ? year.toString() : (year || "");

  // Format odometer
  const displayOdometer = typeof odometer === "object" && odometer
    ? `${odometer.display ? `${odometer.display}` : odometer.value?.toString() || ""}`
    : (odometer || "");

  // Format ownership
  const displayOwnership = typeof ownership === "number"
    ? `${ordinalSuffix(ownership)} Owner`
    : (ownership || "");

  // Format prices
  const displayListingPrice = typeof listingPrice === "number"
    ? formatPriceToShort(listingPrice)
    : (listingPrice || "");

  const displayOriginalPrice = typeof originalPrice === "number"
    ? formatPriceToShort(originalPrice)
    : (originalPrice || "");

  // Format EMI details
  const displayEmiDetails = typeof emiDetails === "object" && emiDetails
    ? (emiDetails.displayText || "")
    : (emiDetails || "");

  // Format other fields
  const displayFuelType = fuelType || "";
  const displayCityRto = addSeparator(cityRto);
  const displayCarName = carName || "";
  const displayVariant = variant || "";

  // Format address
  const displayAddress = typeof address === "object" ? address?.locality : address || "";

  // Get image URL
  const imageUrl = listingImage?.bgRemovedUri || listingImage?.uri || listingImage?.url || "";

  // Create specifications array
  const specifications: Array<{ label: string }> = [
    ...(displayOdometer ? [{ label: displayOdometer }] : []),
    { label: displayFuelType },
    { label: displayOwnership },
    ...(displayCityRto ? [{ label: displayCityRto }] : []),
  ].filter(spec => spec.label).slice(0, 4);

  const displayBusinessTag = businessTag?.label || "";

  return {
    displayYear,
    displayOdometer,
    displayOwnership,
    displayListingPrice,
    displayOriginalPrice,
    displayEmiDetails,
    displayFuelType,
    displayCityRto,
    displayCarName,
    displayVariant,
    displayBusinessTag,
    displayAddress,
    imageUrl,
    specifications,
  };
};

// Export individual utility functions for use elsewhere
export { addSeparator, ordinalSuffix, formatPriceToShort };

// Export the main formatter as default
export default formatCarCardData;
