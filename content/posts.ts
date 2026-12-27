import HowDnsWorks from './posts/how-dns-works.mdx';
import BigONotation from './posts/big-o-notation.mdx';
import HowHttpsWorks from './posts/how-https-works.mdx';
import GitMentalModel from './posts/git-mental-model.mdx';
import HowLlmsWork from './posts/how-llms-work.mdx';
import SqlIndexes from './posts/sql-indexes-explained.mdx';
import TcpVsUdp from './posts/tcp-vs-udp.mdx';
import CachingStrategies from './posts/caching-strategies.mdx';
import PasswordHashing from './posts/password-hashing.mdx';
import HowCompilersWork from './posts/how-compilers-work.mdx';

export type Category = 'Computer Science' | 'Web Development' | 'Artificial Intelligence' | 'Cybersecurity' | 'Software Engineering';

export type Post = {
  slug: string; title: string; description: string; category: Category; date: string; updated?: string;
  tags: string[]; readTime: number; author: string; authorInitials: string; image: string;
  featured?: boolean; popular: number; Content: React.ComponentType;
};

const AUTHOR = 'GlobalSilicon Editors';
const INITIALS = 'GS';

export const posts: Post[] = [
  { slug: 'how-dns-works', tags: ['dns', 'networking', 'internet'], title: "How DNS Works: The Internet's Phone Book, Explained Properly", description: 'Every click starts with a DNS lookup. Here is the full journey — resolvers, root servers, caching, TTLs and the attacks that target them.', category: 'Web Development', date: '2026-12-27', readTime: 9, author: AUTHOR, authorInitials: INITIALS, image: '/images/how-dns-works.jpg', featured: true, popular: 100, Content: HowDnsWorks },
  { slug: 'big-o-notation', tags: ['algorithms', 'big o', 'complexity'], title: 'Big O Notation Without the Fear: A Practical Guide for Working Programmers', description: 'Big O is not an exam topic, it is a budgeting tool. Learn to read growth rates, spot hidden quadratics and choose data structures with confidence.', category: 'Computer Science', date: '2026-12-27', readTime: 9, author: AUTHOR, authorInitials: INITIALS, image: '/images/big-o-notation.jpg', popular: 98, Content: BigONotation },
  { slug: 'how-https-works', tags: ['https', 'tls', 'security'], title: 'How HTTPS Actually Works: TLS, Certificates, and Why the Padlock Matters', description: 'The padlock hides a remarkable negotiation. TLS handshakes, certificate chains, forward secrecy and what HTTPS does not protect you from.', category: 'Cybersecurity', date: '2026-12-27', readTime: 9, author: AUTHOR, authorInitials: INITIALS, image: '/images/how-https-works.jpg', popular: 97, Content: HowHttpsWorks },
  { slug: 'how-large-language-models-work', tags: ['llm', 'ai', 'transformers'], title: 'How Large Language Models Work: Tokens, Attention, and Prediction', description: 'No magic, just mathematics at enormous scale. Tokens, embeddings, attention and training — the complete mental model of modern AI.', category: 'Artificial Intelligence', date: '2026-12-27', readTime: 10, author: AUTHOR, authorInitials: INITIALS, image: '/images/how-llms-work.jpg', popular: 99, Content: HowLlmsWork },
  { slug: 'git-mental-model', tags: ['git', 'version control', 'workflow'], title: 'The Git Mental Model: Commits, Branches, and Merges Finally Click', description: 'Stop memorising Git commands. Once you see the commit graph, branches, rebases and merges become obvious — and recoverable.', category: 'Software Engineering', date: '2026-12-27', readTime: 9, author: AUTHOR, authorInitials: INITIALS, image: '/images/git-mental-model.jpg', popular: 95, Content: GitMentalModel },
  { slug: 'sql-indexes-explained', tags: ['sql', 'databases', 'performance'], title: 'SQL Indexes Explained: Why Your Query Is Slow and How to Fix It', description: 'A missing index turns milliseconds into minutes. B-trees, selectivity, composite indexes and reading an execution plan like a detective.', category: 'Software Engineering', date: '2026-12-27', readTime: 9, author: AUTHOR, authorInitials: INITIALS, image: '/images/sql-indexes-explained.jpg', popular: 94, Content: SqlIndexes },
  { slug: 'tcp-vs-udp', tags: ['tcp', 'udp', 'networking'], title: 'TCP vs UDP: Choosing the Right Transport for Your Application', description: 'Reliability or speed? Handshakes, congestion control, head-of-line blocking and why QUIC rewrote the rules on top of UDP.', category: 'Computer Science', date: '2026-12-27', readTime: 9, author: AUTHOR, authorInitials: INITIALS, image: '/images/tcp-vs-udp.jpg', popular: 92, Content: TcpVsUdp },
  { slug: 'caching-strategies', tags: ['caching', 'performance', 'architecture'], title: 'Caching Strategies That Actually Work: From Browser to Database', description: 'There are only two hard things in computer science, and cache invalidation is one of them. TTLs, stampedes, stale-while-revalidate and layered caches.', category: 'Web Development', date: '2026-12-27', readTime: 9, author: AUTHOR, authorInitials: INITIALS, image: '/images/caching-strategies.jpg', popular: 93, Content: CachingStrategies },
  { slug: 'password-hashing-done-right', tags: ['passwords', 'hashing', 'security'], title: 'Password Hashing Done Right: bcrypt, Argon2, and the Mistakes to Avoid', description: 'MD5 and SHA-256 are the wrong tools for passwords. Salts, work factors, memory-hard functions and migrating legacy hashes safely.', category: 'Cybersecurity', date: '2026-12-27', readTime: 9, author: AUTHOR, authorInitials: INITIALS, image: '/images/password-hashing.jpg', popular: 96, Content: PasswordHashing },
  { slug: 'how-compilers-work', tags: ['compilers', 'programming languages'], title: 'How Compilers Work: From Source Code to Machine Code in Five Acts', description: 'Lexing, parsing, type checking, optimisation and code generation — the full journey your code takes before the CPU ever sees it.', category: 'Computer Science', date: '2026-12-27', readTime: 10, author: AUTHOR, authorInitials: INITIALS, image: '/images/how-compilers-work.jpg', popular: 91, Content: HowCompilersWork },
];

export function getPost(slug: string) { return posts.find((post) => post.slug === slug); }
export function getRelatedPosts(current: Post, limit = 3) {
  return posts.filter((post) => post.slug !== current.slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category) || b.popular - a.popular)
    .slice(0, limit);
}
