const ONES = [
  'Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
  'Seventeen', 'Eighteen', 'Nineteen',
];

const TENS = [
  '', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety',
];

/**
 * Component names cannot start with a number, so spell it out:
 * - "8b10b"    -> "Eightb10b"
 * - "72Hour"   -> "SeventyTwoHour"
 * - "8021X"    -> "Eight021X" (3+ digits: only the first one is spelled)
 */
export function spellLeadingNumber(name: string): string {
  const digits = name.match(/^\d+/)?.[0];
  if (!digits) return name;

  const rest = name.slice(digits.length);
  const n = Number(digits);

  if (digits.length > 2) return ONES[Number(digits[0])] + digits.slice(1) + rest;
  if (n < 20) return ONES[n] + rest;

  const ones = n % 10;
  return TENS[Math.floor(n / 10)] + (ones ? ONES[ones] : '') + rest;
}