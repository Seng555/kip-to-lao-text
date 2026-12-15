# Kip to Lao text

A Next.js app and HTTP API for writing amounts on Lao receipts. Type an
amount to see it in Lao words, Lao digits and a romanized reading. The
preview runs in the browser. Its link opens the same result as JSON.

![Live amount preview and API example](docs/preview.png)

## Run locally

Use Node.js 22 or 24. The app bundles Noto Sans Lao with the build.

```sh
npm ci
npm test
npm run dev
```

Open [the converter](http://localhost:3000) or
[request the number 21](http://localhost:3000/api/kiptext?number=21).

```json
{"number":"21","lo":"ຊາວເອັດ","origin":"໒໑","oke":"sao et"}
```

## Why the API accepts a string

An invoice can show `1.20` or `1.2`. Parsing the entire value as a JavaScript
number would lose the final zero. The [formatter](app/kiptext.ts) splits the
input before conversion. `number` keeps the original text and `origin` maps
each digit to Lao. When a decimal point is present, the spoken forms read two
digits after it. For example, `1.20` reads as `neung chut song soun`.

Pass exactly one `number` from 0 through 9,999,999,999 with up to two decimal
places. Signs, commas, scientific notation, duplicate parameters and values
above the limit return HTTP 400. The [route](app/api/kiptext/route.ts) and
[React preview](app/amount-preview.tsx) use the same validation.

## Checks

`npm test` compiles the route and runs the [test cases](test/kiptext.test.cjs).
Use `npm run lint` and `npm run build` to check the complete app.
