import { posts } from '@/content/posts';
import { absoluteUrl, imageUrl, SITE_DESCRIPTION, SITE_NAME } from '@/content/site';

export const dynamic = 'force-static';
const escape = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const updated = sorted[0] ? `${sorted[0].updated ?? sorted[0].date}T12:00:00Z` : new Date().toISOString();
  const entries = sorted.map((post) => {
    const url = escape(absoluteUrl(`/posts/${post.slug}/`));
    return `<entry><title>${escape(post.title)}</title><link href="${url}"/><id>${url}</id><published>${post.date}T12:00:00Z</published><updated>${post.updated ?? post.date}T12:00:00Z</updated><summary>${escape(post.description)}</summary><category term="${escape(post.category)}"/>${post.tags.map((t) => `<category term="${escape(t)}"/>`).join('')}<author><name>${escape(post.author)}</name></author><link rel="enclosure" type="image/jpeg" href="${escape(imageUrl(post.image))}"/></entry>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">\n<title>${escape(SITE_NAME)}</title>\n<subtitle>${escape(SITE_DESCRIPTION)}</subtitle>\n<link href="${escape(absoluteUrl('/'))}"/>\n<link rel="self" href="${escape(absoluteUrl('/atom.xml'))}"/>\n<id>${escape(absoluteUrl('/'))}</id>\n<updated>${updated}</updated>\n<icon>${escape(absoluteUrl('/icons/icon-192.png'))}</icon>\n${entries}\n</feed>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
}
