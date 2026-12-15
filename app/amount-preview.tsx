'use client';

import { useState } from 'react';
import { AmountError, convertAmount } from './kiptext';

function preview(value: string) {
  try {
    return convertAmount(value);
  } catch (error) {
    if (error instanceof AmountError) return null;
    throw error;
  }
}

export default function AmountPreview() {
  const [amount, setAmount] = useState('125000.50');
  const result = preview(amount);
  const invalid = Boolean(amount && !result);

  return (
    <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="p-5 sm:p-7">
        <label htmlFor="amount" className="font-semibold">ຈຳນວນເງິນ · Amount</label>
        <div className="relative mt-2">
          <input
            id="amount"
            inputMode="decimal"
            autoComplete="off"
            value={amount}
            onChange={event => setAmount(event.target.value)}
            aria-invalid={invalid}
            aria-describedby={invalid ? 'amount-error' : 'amount-hint'}
            className="w-full rounded-lg border border-slate-300 py-3 pl-4 pr-16 text-2xl tabular-nums outline-teal-700 aria-invalid:border-red-600"
          />
          <span className="absolute top-1/2 right-4 -translate-y-1/2 font-medium text-slate-500">LAK</span>
        </div>
        <p id="amount-hint" className="mt-2 text-sm text-slate-600" lang="en">
          Enter 0 to 9,999,999,999 with up to two decimal places.
        </p>
        {invalid && <p role="alert" id="amount-error" className="mt-2 text-sm text-red-800">
          ກວດເບິ່ງຕົວເລກອີກຄັ້ງ · Check the amount and leave out commas.
        </p>}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {result && (
          <div className="space-y-3 bg-teal-950 p-5 text-white [overflow-wrap:anywhere] sm:p-7">
            <p className="text-xl text-teal-200">{result.origin}</p>
            <p className="text-2xl leading-relaxed font-medium">{result.lo}</p>
            <p lang="lo-Latn" className="text-teal-100">{result.oke}</p>
            <a href={'/api/kiptext?number=' + result.number}
              className="inline-block rounded font-mono text-sm text-teal-100 underline underline-offset-4">
              GET /api/kiptext?number={result.number}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
