import Link from 'next/link';
import { pageMetadata } from '@/content/seo';
export const metadata = pageMetadata({ title: 'About GlobalSilicon', description: 'An independent publication explaining computer science and technology properly — deeply, clearly, and without filler.', path: '/about/' });
export default function Page() {
  return <main className="article-page"><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>About GlobalSilicon</span></div>
    <header className="article-header"><span className="tag">GlobalSilicon</span><h1>About GlobalSilicon</h1><p>An independent publication explaining computer science and technology properly — deeply, clearly, and without filler.</p></header>
    <div className="article-layout"><span/><div className="article-content"><p>GlobalSilicon exists for one reason: most technology writing is either too shallow to be useful or too dense to enjoy. We publish the middle path — research-level explanations of computer science, the web, artificial intelligence, cybersecurity and software engineering, written so a curious reader can actually finish them and walk away understanding something real.</p>
<h2 className="article-h2">What we publish</h2><p>Long-form guides that start from first principles: how DNS really resolves a name, why a database index makes a query fast, what a compiler does between your source code and the CPU, how large language models predict the next token. Every article is built to be read, not skimmed — with examples, tables, code and honest trade-offs.</p>
<h2 className="article-h2">Our standards</h2><ul><li>Accuracy first: claims are checked, numbers are shown, uncertainty is admitted.</li><li>No filler: if a paragraph does not teach something, it does not ship.</li><li>Original artwork: every cover image on this site is generated for the article it illustrates.</li><li>Useful endings: articles close with free, relevant tools you can try immediately.</li></ul>
<h2 className="article-h2">MeridianParagon</h2><p>GlobalSilicon is a sister publication of <a className="article-link" href="https://meridianparagon.com">MeridianParagon</a>, a library of around 400 free online tools for developers, students and everyday problem-solvers. When an article recommends a tool, it links there so you can practise what you just read.</p>
<p>New articles are published continuously across our five topics. Start with the <Link className="article-link" href="/#stories">latest articles</Link> or browse by <Link className="article-link" href="/#topics">topic</Link>.</p></div></div>
  </div></main>;
}
