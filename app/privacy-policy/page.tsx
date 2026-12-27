import Link from 'next/link';
import { pageMetadata } from '@/content/seo';
export const metadata = pageMetadata({ title: 'Privacy Policy', description: 'How GlobalSilicon handles data, cookies, analytics and advertising.', path: '/privacy-policy/' });
export default function Page() {
  return <main className="article-page"><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Privacy Policy</span></div>
    <header className="article-header"><span className="tag">GlobalSilicon</span><h1>Privacy Policy</h1><p>How GlobalSilicon handles data, cookies, analytics and advertising.</p></header>
    <div className="article-layout"><span/><div className="article-content"><p><em>Last updated: December 27, 2026.</em></p>
<h2 className="article-h2">What we collect</h2><p>GlobalSilicon is a static publication. Reading articles requires no account and we do not ask for your name, email address or phone number. Your browser may store small preferences locally on your own device — such as theme choice and saved articles — and that data never leaves your device.</p>
<h2 className="article-h2">Analytics and advertising</h2><p>We may use privacy-respecting analytics to understand which articles help readers, and advertising partners such as Google AdSense may use cookies to serve and measure ads, including personalised ads where permitted. You can control ad personalisation in your Google account settings and block cookies in your browser; articles remain fully readable either way.</p>
<h2 className="article-h2">External links</h2><p>Articles link to external sites, including our sister site <a className="article-link" href="https://meridianparagon.com">MeridianParagon</a>. Those sites have their own privacy policies, which we encourage you to read.</p>
<h2 className="article-h2">Children</h2><p>This publication is written for a general audience and is not directed at children under 13. We do not knowingly collect personal information from children.</p>
<h2 className="article-h2">Your rights and changes</h2><p>Depending on where you live, you may have rights to access, correct or delete personal data held about you; because we hold almost none, most requests resolve immediately. If this policy changes, the updated date above changes with it.</p></div></div>
  </div></main>;
}
