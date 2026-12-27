import Link from 'next/link';
import { pageMetadata } from '@/content/seo';
export const metadata = pageMetadata({ title: 'Contact', description: 'How to reach the GlobalSilicon editors with corrections, questions and article suggestions.', path: '/contact/' });
export default function Page() {
  return <main className="article-page"><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></div>
    <header className="article-header"><span className="tag">GlobalSilicon</span><h1>Contact</h1><p>How to reach the GlobalSilicon editors with corrections, questions and article suggestions.</p></header>
    <div className="article-layout"><span/><div className="article-content"><p>We read every correction and suggestion. The fastest way to reach us about an article is through the feedback channel attached to that article&apos;s discussion, or via our sister site <a className="article-link" href="https://meridianparagon.com">MeridianParagon</a>.</p>
<h2 className="article-h2">Corrections</h2><p>Found a factual error, a broken example or a misleading simplification? Tell us the article title, the section, and what should change. Verified corrections are applied to the article and noted with an updated date.</p>
<h2 className="article-h2">Article suggestions</h2><p>We prioritise topics readers are actively searching for: confusing concepts, expensive mistakes, and systems people use daily without understanding. Suggest a topic with one sentence on what is confusing about it today.</p>
<h2 className="article-h2">What we cannot do</h2><p>We cannot debug private codebases, recover accounts, or provide individual tutoring by message. For hands-on tasks, the free tools at <a className="article-link" href="https://meridianparagon.com">meridianparagon.com</a> solve most day-to-day problems instantly.</p></div></div>
  </div></main>;
}
