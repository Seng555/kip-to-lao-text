export const MAX_NUMBER = 9_999_999_999;

const lao = {
  digits: ['ສູນ', 'ໜຶ່ງ', 'ສອງ', 'ສາມ', 'ສີ່', 'ຫ້າ', 'ຫົກ', 'ເຈັດ', 'ແປດ', 'ເກົ້າ'],
  units: ['ຕື້', 'ລ້ານ', 'ແສນ', 'ຫມື່ນ', 'ພັນ', 'ຮ້ອຍ'],
  ten: 'ສິບ', twenty: 'ຊາວ', finalOne: 'ເອັດ', point: 'ຈຸດ', separator: '',
};

const romanized: typeof lao = {
  digits: ['soun', 'neung', 'song', 'sam', 'si', 'ha', 'hok', 'chet', 'paet', 'kao'],
  units: ['teu', 'lan', 'saen', 'muen', 'phan', 'hoi'],
  ten: 'sip', twenty: 'sao', finalOne: 'et', point: 'chut', separator: ' ',
};

const scales = [1_000_000_000, 1_000_000, 100_000, 10_000, 1_000, 100];

export function mapFromOrigin(value: number | string): string {
  return String(value).replace(/[0-9]/g, digit => '໐໑໒໓໔໕໖໗໘໙'[Number(digit)]);
}

function integerWords(amount: number, words: typeof lao): string[] {
  if (amount === 0) return [words.digits[0]];
  const parts: string[] = [];
  for (const [index, scale] of scales.entries()) {
    if (amount < scale) continue;
    parts.push(...integerWords(Math.floor(amount / scale), words), words.units[index]);
    amount %= scale;
  }

  const tens = Math.floor(amount / 10);
  const ones = amount % 10;
  if (tens > 2) parts.push(words.digits[tens]);
  if (tens) parts.push(tens === 2 ? words.twenty : words.ten);
  if (ones) parts.push(tens && ones === 1 ? words.finalOne : words.digits[ones]);
  return parts;
}

export class AmountError extends RangeError {
  constructor(message: string, readonly max?: number) {
    super(message);
  }
}

function parseAmount(input: string) {
  if (typeof input !== 'string' || !/^\d+(\.\d{1,2})?$/.test(input)) {
    throw new AmountError('Invalid number');
  }
  const [whole, fraction = ''] = input.split('.');
  const integer = Number(whole);
  if (integer > MAX_NUMBER || (integer === MAX_NUMBER && /[1-9]/.test(fraction))) {
    throw new AmountError('Number too large. Max allowed is ' + MAX_NUMBER + '.', MAX_NUMBER);
  }
  return { integer, fraction };
}

function format({ integer, fraction }: ReturnType<typeof parseAmount>, words: typeof lao): string {
  const parts = integerWords(integer, words);
  if (fraction) {
    const [a, b] = fraction.padEnd(2, '0');
    parts.push(words.point, words.digits[Number(a)], words.digits[Number(b)]);
  }
  return parts.join(words.separator);
}

export function KIPTEXT(value: number): string {
  return format(parseAmount(String(value)), lao);
}

export function KIPTEXTOKE(value: number): string {
  return format(parseAmount(String(value)), romanized);
}

export function convertAmount(number: string) {
  const amount = parseAmount(number);
  return { number, lo: format(amount, lao), origin: mapFromOrigin(number), oke: format(amount, romanized) };
}
