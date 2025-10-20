/**
 * Standardized formatting utilities for the real estate mapping application
 * 
 * Units:
 * - Currency: mm (millions), bn (billions)
 * - Area: tsubo only (no sqm conversions)
 */

/**
 * Format currency values with standardized units
 * @param amount - Amount in the base currency unit
 * @returns Formatted currency string with appropriate unit
 */
export const formatCurrency = (amount: number): string => {
  if (amount >= 1000000000) {
    return `¥${(amount / 1000000000).toFixed(1)}bn`;
  } else if (amount >= 1000000) {
    return `¥${(amount / 1000000).toFixed(1)}mm`;
  } else if (amount >= 1000) {
    return `¥${(amount / 1000).toFixed(0)}K`;
  }
  return `¥${amount.toLocaleString()}`;
};

/**
 * Format NRA (Net Rentable Area) values in tsubo only
 * @param nra - NRA value in tsubo
 * @returns Formatted NRA string with tsubo unit
 */
export const formatNRA = (nra: number): string => {
  if (nra >= 1000) {
    return `${(nra / 1000).toFixed(0)}K tsubo`;
  }
  return `${nra} tsubo`;
};

/**
 * Format area values in tsubo only (removes sqm conversions)
 * @param areaString - Area string that may contain sqm conversions
 * @returns Formatted area string with tsubo only
 */
export const formatArea = (areaString: string): string => {
  // Extract tsubo value and remove sqm conversion
  const tsuboMatch = areaString.match(/([\d,]+\.?\d*)tb/);
  if (tsuboMatch) {
    return `${tsuboMatch[1]} tsubo`;
  }
  return areaString; // Return as-is if no tsubo pattern found
};

/**
 * Format percentage values
 * @param value - Percentage value
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted percentage string
 */
export const formatPercentage = (value: number, decimals: number = 1): string => {
  return `${value.toFixed(decimals)}%`;
};

/**
 * Format large numbers with K notation
 * @param value - Number to format
 * @param decimals - Number of decimal places (default: 0)
 * @returns Formatted number string
 */
export const formatLargeNumber = (value: number, decimals: number = 0): string => {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(decimals)}K`;
  }
  return value.toString();
};
