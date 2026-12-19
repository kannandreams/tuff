// Builds /llms.txt and /llms-full.txt (https://llmstxt.org) from the docs
// collection, so AI tools can read the documentation as plain Markdown.
import { getCollection, type CollectionEntry } from 'astro:content';

export const site = 'https://tuffcli.dev';

export const summary =
  'Tuff is an open source CLI and SDK that installs, versions, and governs the skills, tools, MCP servers, hooks, and policies of coding agents such as Claude Code, Codex, Cursor, OpenCode, and Pi. It records each capability in a tuff.lock file, writes it in each agent’s native format, shows drift from the installed baseline, and fails CI when tracked files change.';

export const facts = [
  'Install: `uv tool install tuffcli`, `pip install tuffcli`, `brew install tuff` (after `brew tap kannandreams/homebrew-tuff`), or `cargo install tuffcli`. Then run `tuff init` in a project.',
  'Source code: https://github.com/kannandreams/tuff (MIT license, written in Rust).',
  'Python SDK: `pip install tuff-sdk`, imported as `tuff_sdk`. Rust library: the `tuff-packs` crate.',
  'Packages: https://crates.io/crates/tuffcli and https://pypi.org/project/tuffcli/',
];

// Sections in reading order: the first path segment of a docs id, its label,
// and pages listed first within it. Ids outside these sections go under Other.
const sections: { prefix: string; label: string; first?: string[] }[] = [
  { prefix: '', label: 'Start here', first: ['intro', 'installation', 'getting-started', 'usage-scenarios'] },
  { prefix: 'primitives', label: 'Capabilities', first: ['primitives/overview', 'primitives/format'] },
  { prefix: 'concepts', label: 'Concepts' },
  { prefix: 'cli', label: 'CLI reference', first: ['cli'] },
  { prefix: 'sdk', label: 'SDK', first: ['sdk'] },
  { prefix: 'guides', label: 'Guides' },
  { prefix: 'spec', label: 'Specifications' },
  { prefix: 'comparison', label: 'Comparisons' },
  { prefix: 'blog', label: 'Blog' },
];

// Pages that hold no product information.
const skipped = new Set(['404', 'credits', 'privacy', 'development']);

export type Doc = CollectionEntry<'docs'>;

export function pageUrl(doc: Doc): string {
  return `${site}/${doc.id === 'index' ? '' : `${doc.id}/`}`;
}

export async function groupedDocs(): Promise<{ label: string; docs: Doc[] }[]> {
  const docs = (await getCollection('docs')).filter((doc) => !skipped.has(doc.id) && !doc.data.draft);
  const sectionOf = (doc: Doc) => {
    const top = doc.id.includes('/') ? doc.id.split('/')[0] : '';
    if (top === '' && sections.some((s) => s.prefix === doc.id)) return doc.id;
    return sections.some((s) => s.prefix === top) ? top : 'other';
  };
  const groups = sections.map((section) => {
    const rank = (doc: Doc) => {
      const index = section.first?.indexOf(doc.id) ?? -1;
      return index === -1 ? Number.MAX_SAFE_INTEGER : index;
    };
    const members = docs
      .filter((doc) => sectionOf(doc) === section.prefix)
      .sort((a, b) => rank(a) - rank(b) || a.id.localeCompare(b.id));
    return { label: section.label, docs: members };
  });
  const other = docs.filter((doc) => sectionOf(doc) === 'other');
  if (other.length) groups.push({ label: 'Other', docs: other });
  return groups.filter((group) => group.docs.length > 0);
}

// The Markdown source of a page without MDX import and export lines.
export function plainBody(doc: Doc): string {
  return (doc.body ?? '')
    .split('\n')
    .filter((line) => !/^(import|export) /.test(line))
    .join('\n')
    .trim();
}

export function textResponse(body: string): Response {
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
