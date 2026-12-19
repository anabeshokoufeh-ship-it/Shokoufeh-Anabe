const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function formatToman(amount: number): string {
  const formatted = new Intl.NumberFormat('en-US').format(Math.round(amount));
  return `${toPersianDigits(formatted.replace(/,/g, '٬'))} تومان`;
}

export function formatNumber(value: number): string {
  return toPersianDigits(new Intl.NumberFormat('en-US').format(value).replace(/,/g, '٬'));
}
