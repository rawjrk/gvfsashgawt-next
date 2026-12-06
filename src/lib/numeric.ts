export const sanitizeNumeric = (value: string, allowNegative = false) =>
  value.replace(allowNegative ? /[^\d-]/g : /\D/g, "");

export const toDecimalLength = (value: number) =>
  Math.floor(Math.log10(value || 1)) + 1;

export const formatPadded = (value: number, digits: number): string =>
  value.toString(10).padStart(digits, "0");
