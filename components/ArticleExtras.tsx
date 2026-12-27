type Tool = { name: string; href: string; note: string };
export function KeyTakeaways({ items }: { items: string[] }) {
  return <aside className="key-takeaways"><strong>Key takeaways</strong><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></aside>;
}
export function ToolBox({ tools }: { tools: Tool[] }) {
  return <section className="tool-box"><h2 className="article-h2">Free tools you can try</h2>
  <p>Put this guide into practice with these free tools from <a className="article-link" href="https://meridianparagon.com">MeridianParagon</a>:</p>
  <ul>{tools.map((t) => <li key={t.href}><a className="article-link" href={t.href}>{t.name}</a> — {t.note}</li>)}</ul></section>;
}
export function CompareTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return <div className="table-scroll"><table className="article-table"><thead><tr>{head.map((h)=><th key={h}>{h}</th>)}</tr></thead>
  <tbody>{rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>;
}
