// /llms.txt: a Markdown index of the documentation for AI tools.
import type { APIRoute } from 'astro';
import { facts, groupedDocs, pageUrl, site, summary, textResponse } from '../lib/llms';

export const GET: APIRoute = async () => {
  const lines = ['# Tuff', '', `> ${summary}`, '', ...facts.map((fact) => `- ${fact}`), ''];
  lines.push(`The full text of every page below is in ${site}/llms-full.txt.`, '');
  for (const group of await groupedDocs()) {
    lines.push(`## ${group.label}`, '');
    for (const doc of group.docs) {
      lines.push(`- [${doc.data.title}](${pageUrl(doc)}): ${doc.data.description ?? ''}`.trimEnd());
    }
    lines.push('');
  }
  lines.push('## Optional', '', `- [MCP catalog](${site}/mcp-catalog/): MCP servers installable by name with tuff add mcp.`, `- [Blog feed](${site}/blog/rss.xml): RSS feed of the Tuff blog.`, '');
  return textResponse(lines.join('\n'));
};
