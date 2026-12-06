export const formatValue = (value: number, decimals: number): string =>
  value.toString(10).padStart(decimals, "0");

export const toDecimalLength = (value: number) =>
  Math.floor(Math.log10(value || 1)) + 1;
