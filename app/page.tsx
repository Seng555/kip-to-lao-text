import AmountPreview from './amount-preview';
import { convertAmount } from './kiptext';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <header>
          <p className="font-mono text-sm font-semibold tracking-widest text-teal-800">KIPTEXT / API</p>
          <h1 className="mt-3 text-3xl leading-snug font-bold sm:text-4xl">ອ່ານຈຳນວນເງິນເປັນພາສາລາວ</h1>
          <p lang="en" className="mt-2 text-lg text-slate-600">Convert kip amounts to Lao words, digits and pronunciation.</p>
        </header>
        <AmountPreview />
        <section className="mt-10 space-y-4">
          <h2 className="text-xl font-bold">ວິທີໃຊ້ · API reference</h2>
          <p className="leading-7">ສົ່ງຈຳນວນເງິນໃນ <code>number</code> ໂດຍບໍ່ຕ້ອງໃສ່ຈຸດຈ້ຳຂັ້ນຫຼັກພັນ.</p>
          <p lang="en" className="leading-7 text-slate-600">
            Pass one <code>number</code> parameter. The response includes Lao words (<code>lo</code>),
            Lao digits (<code>origin</code>) and a romanized reading (<code>oke</code>).
            Missing, repeated or invalid numbers return HTTP 400.
          </p>
          <pre className="rounded-xl border border-slate-200 bg-white p-5 text-sm leading-7 whitespace-pre-wrap [overflow-wrap:anywhere]">
            <code>GET /api/kiptext?number=21{'\n\n'}{JSON.stringify(convertAmount('21'), null, 2)}</code>
          </pre>
        </section>
        <footer className="mt-10 text-sm text-slate-500">© 2025 IT-NEUNG · Lao Number to Text API</footer>
      </div>
    </main>
  );
}
