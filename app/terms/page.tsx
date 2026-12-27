import Link from 'next/link';
import { pageMetadata } from '@/content/seo';
export const metadata = pageMetadata({ title: 'Terms of Use', description: 'The terms that govern reading and reusing GlobalSilicon content.', path: '/terms/' });
export default function Page() {
  return <main className="article-page"><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Terms of Use</span></div>
    <header className="article-header"><span className="tag">GlobalSilicon</span><h1>Terms of Use</h1><p>The terms that govern reading and reusing GlobalSilicon content.</p></header>
    <div className="article-layout"><span/><div className="article-content"><p><em>Last updated: December 27, 2026.</em></p>
<h2 className="article-h2">Reading and sharing</h2><p>You may read, link to and share GlobalSilicon articles freely. Short quotations with clear attribution and a link back are welcome.</p>
<h2 className="article-h2">Copyright</h2><p>Articles, artwork and site design are copyrighted by GlobalSilicon unless stated otherwise. Republishing full articles, scraping the archive, or using our artwork commercially requires prior written permission. Code snippets inside articles may be reused in your own projects with attribution.</p>
<h2 className="article-h2">Acceptable use</h2><p>Do not attempt to disrupt the site, misrepresent our content as your own, or use automated access in ways that degrade service for other readers.</p>
<h2 className="article-h2">Liability</h2><p>The site is provided as-is, without warranties of any kind. To the extent permitted by law, GlobalSilicon is not liable for losses arising from reliance on published information; see our <Link className="article-link" href="/disclaimer/">Disclaimer</Link>.</p>
<h2 className="article-h2">Changes</h2><p>These terms may be updated as the publication grows. Continued use of the site after an update means you accept the revised terms.</p></div></div>
  </div></main>;
}
