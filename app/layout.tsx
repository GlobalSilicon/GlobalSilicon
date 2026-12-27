import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { absoluteUrl, DEFAULT_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '@/content/site';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: SITE_TITLE, template: `%s — ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ['computer science', 'technology', 'algorithms', 'artificial intelligence', 'cybersecurity', 'software engineering', 'web development'],
  authors: [{ name: `${SITE_NAME} Editors`, url: absoluteUrl('/authors/globalsilicon-editors/') }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'technology',
  referrer: 'origin-when-cross-origin',
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: absoluteUrl('/'), languages: { en: absoluteUrl('/'), 'x-default': absoluteUrl('/') }, types: { 'application/rss+xml': absoluteUrl('/rss.xml'), 'application/atom+xml': absoluteUrl('/atom.xml'), 'application/feed+json': absoluteUrl('/feed.json') } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_US', title: SITE_TITLE, description: SITE_DESCRIPTION, url: absoluteUrl('/'), images: [{ url: DEFAULT_IMAGE, width: 1200, height: 630, alt: SITE_TITLE }] },
  twitter: { card: 'summary_large_image', title: SITE_TITLE, description: SITE_DESCRIPTION, images: [{ url: DEFAULT_IMAGE, alt: SITE_TITLE }] },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'UXyKo6HBj-I_fwPdoupRYA4IpDC5YEB9JMBVsDcs4V8',
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : {},
  },
};

export const viewport: Viewport = { themeColor: '#c8f169', colorScheme: 'light dark', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com"/>
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&amp;family=DM+Sans:wght@400;500;600;700;800&amp;family=Manrope:wght@400;500;600;700;800&amp;display=swap"/>
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-L3X15S6C71"></script>
    <script dangerouslySetInnerHTML={{ __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-L3X15S6C71');" }} />
  </head><body><JsonLd data={{ '@context': 'https://schema.org', '@graph': [{ '@type': 'Organization', '@id': absoluteUrl('/#organization'), name: SITE_NAME, url: absoluteUrl('/'), logo: { '@type': 'ImageObject', url: absoluteUrl('/icons/icon-512.png'), width: 512, height: 512 }, description: SITE_DESCRIPTION }, { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: SITE_NAME, alternateName: SITE_TITLE, url: absoluteUrl('/'), description: SITE_DESCRIPTION, inLanguage: 'en-US', publisher: { '@id': absoluteUrl('/#organization') } }, { '@type': 'Blog', '@id': absoluteUrl('/#blog'), name: SITE_NAME, url: absoluteUrl('/'), description: SITE_DESCRIPTION, inLanguage: 'en-US', publisher: { '@id': absoluteUrl('/#organization') } }] }}/><Header/>{children}<Footer/></body></html>;
}
