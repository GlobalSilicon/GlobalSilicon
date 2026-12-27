import type { Category } from './posts';
export const topics: { name: Category; slug: string; description: string }[] = [
  { name: 'Computer Science', slug: 'computer-science', description: 'Algorithms, data structures, compilers and the core ideas every programmer should truly understand.' },
  { name: 'Web Development', slug: 'web-development', description: 'How the web really works: HTTP, DNS, browsers, APIs, caching and building fast, reliable sites.' },
  { name: 'Artificial Intelligence', slug: 'artificial-intelligence', description: 'Machine learning and large language models explained from first principles, without the hype.' },
  { name: 'Cybersecurity', slug: 'cybersecurity', description: 'Encryption, authentication, TLS and practical security engineering for builders.' },
  { name: 'Software Engineering', slug: 'software-engineering', description: 'Git, databases, testing, architecture and the craft of shipping software that lasts.' },
];
export const authors = [
  { name: 'GlobalSilicon Editors', slug: 'globalsilicon-editors', initials: 'GS' },
];
export const topicPath = (name: string) => `/topics/${topics.find((t) => t.name === name)!.slug}/`;
export const authorPath = (name: string) => `/authors/${authors.find((a) => a.name === name)!.slug}/`;
