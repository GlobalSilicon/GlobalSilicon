import type { Metadata } from 'next';
import { absoluteUrl, DEFAULT_IMAGE, SITE_NAME } from './site';

type Options = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  keywords?: string[];
  absoluteTitle?: boolean;
  type?: 'website' | 'article' | 'profile';
};

export const feeds = {
  'application/rss+xml': absoluteUrl('/rss.xml'),
  'application/feed+json': absoluteUrl('/feed.json'),
  'application/atom+xml': absoluteUrl('/atom.xml'),
};

export function pageMetadata({ title, description, path, image = DEFAULT_IMAGE, imageWidth = 1200, imageHeight = 630, keywords, absoluteTitle, type = 'website' }: Options): Metadata {
  const url = absoluteUrl(path);
  const images = [{ url: image, width: imageWidth, height: imageHeight, alt: title, type: image.endsWith('.jpg') ? 'image/jpeg' : 'image/png' }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: 'technology',
    alternates: { canonical: url, languages: { en: url, 'x-default': url }, types: feeds },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
    openGraph: { type, siteName: SITE_NAME, locale: 'en_US', title, description, url, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export const breadcrumbs = (items: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: absoluteUrl(path) })),
});

export const itemList = (paths: string[]) => ({
  '@type': 'ItemList',
  itemListElement: paths.map((path, index) => ({ '@type': 'ListItem', position: index + 1, url: absoluteUrl(path) })),
});
