export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com').replace(/\/+$/, '');
export const SITE_NAME = 'GlobalSilicon';
export const SITE_TITLE = 'GlobalSilicon — Computer Science, Explained Properly';
export const SITE_DESCRIPTION = 'Deep, readable guides to computer science and technology: algorithms, the web, AI, security and the systems underneath modern software.';
export const absoluteUrl = (path = '/') => `${SITE_URL}${path}`;
export const DEFAULT_IMAGE = absoluteUrl('/og-default.png');
export const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/+$/, '');
// All images are local files in public/. No hotlinked/online images.
export const imageUrl = (image: string) => absoluteUrl(image.startsWith('/') ? image : `/images/${image}`);
export const photo = (image: string, _width?: number, _quality?: number) => `${BASE_PATH}${image.startsWith('/') ? image : `/images/${image}`}`;
export const photoSet = (_image: string, _widths: number[]) => undefined;
