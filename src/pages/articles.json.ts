import raw from '../../articles.json';
export const GET = () => new Response(JSON.stringify(raw), {headers:{'Content-Type':'application/json; charset=utf-8'}});
