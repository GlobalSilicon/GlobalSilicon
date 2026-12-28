import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { PostCard } from '@/components/PostCard';
import { posts } from '@/content/posts';
import { breadcrumbs, itemList, pageMetadata } from '@/content/seo';
import { absoluteUrl } from '@/content/site';
import { topics } from '@/content/taxonomy';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return topics.map(({ slug }) => ({ slug }));
}

async function find(params: Props['params']) {
  const { slug } = await params;
  const item = topics.find((entry) => entry.slug === slug);
  if (!item) notFound();
  const path = `/topics/${item.slug}/`;
  return { item, path, description: item.description, stories: posts.filter((post) => post.category === item.name) };
}

export async function generateMetadata({ params }: Props) {
  const { item, path, description } = await find(params);
  return pageMetadata({ title: `${item.name} stories`, description, path });
}

export default async function Page({ params }: Props) {
  const { item, path, description, stories } = await find(params);
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: item.name, description, url: absoluteUrl(path) },
    itemList(stories.map((post) => `/posts/${post.slug}/`)),
    breadcrumbs([['Home', '/'], [item.name, path]]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>{item.name}</span></div>
    <header className="article-header"><span className="tag">Topic</span><h1>{item.name}</h1><p>{description}</p></header>
    <p>Prefer learning by doing? Pair these stories with the free <a className="article-link" href="https://meridianparagon.com/category/dev-tools">developer tools</a>, <a className="article-link" href="https://meridianparagon.com/category/calculators">calculators</a> and <a className="article-link" href="https://meridianparagon.com/category/image-tools">image tools</a> on <a className="article-link" href="https://meridianparagon.com">MeridianParagon</a> — around 400 browser-based utilities you can open and try instantly, no sign-up needed.</p>
    <h2 className="article-h2">Stories</h2>
    <div className="post-grid">{stories.map(({ Content: _, ...post }) => <PostCard key={post.slug} post={post}/>)}</div>
  </div></main>;
}
