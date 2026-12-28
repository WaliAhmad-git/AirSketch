import handler from '../../api/ai.js';

export default async request => {
  let status = 200, data;
  const res = { status(s) { status = s; return this; }, json(d) { data = d; } };
  const body = request.method === 'POST' ? await request.json().catch(() => ({})) : {};
  await handler({ method: request.method, body }, res);
  return Response.json(data, { status });
};

export const config = { path: '/api/ai' };
