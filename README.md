# kip to Lao text

A small Next.js app that turns a number of kip into the Lao words you would say out loud,
which is what you need on an invoice or a receipt.

Enter an amount, get the text. The same conversion is available over a route handler for
other services that print receipts.

## Layout

```
app/page.tsx              the form and the result
app/kiptext.ts            the conversion itself
app/api/kiptext/route.ts  JSON endpoint used by the page and by other callers
app/layout.tsx            shell
```

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Use over HTTP

```bash
curl "http://localhost:3000/api/kiptext?amount=1250000"
```

The response carries the Lao text for the amount. The route takes the same value the page
does, so the two can never disagree.

## Notes

- The conversion lives in one module and has no React in it, so it can be imported by a
  script or moved to the server without changes.
- Amounts are handled as integers. Kip has no subunit in everyday use, so there is no decimal
  handling to get wrong.
- Lao digits and the words for tens of thousands are the parts that usually break in a naive
  implementation, which is why this is a module rather than an inline function in the page.
