import { AmountError, convertAmount } from '../../kiptext';

export const runtime = 'edge';

export function GET(req: Request) {
  const values = new URL(req.url).searchParams.getAll('number');
  try {
    if (values.length !== 1) throw new AmountError('Invalid number');
    return Response.json(convertAmount(values[0]));
  } catch (error) {
    if (!(error instanceof AmountError)) throw error;
    const details = error.max ? { max: error.max } : { example: '/api/kiptext?number=123456789' };
    return Response.json({ error: error.message, ...details }, { status: 400 });
  }
}
