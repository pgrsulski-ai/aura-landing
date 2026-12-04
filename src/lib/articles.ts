import raw from '../../articles.json';
export const articles = raw.map(a => ({
  ...a,
  slug: a.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),
  description: a.desc || '',
  isoDate: new Date(a.date + ' UTC').toISOString().slice(0,10)
})).sort((a,b)=>b.isoDate.localeCompare(a.isoDate));
const slugs=new Set<string>();
for(const article of articles){if(!article.slug||slugs.has(article.slug))throw new Error('Empty or duplicate article slug: '+article.title);slugs.add(article.slug);}
export type Article = typeof articles[number];
