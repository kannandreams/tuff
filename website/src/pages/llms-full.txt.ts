// /llms-full.txt: the Markdown source of every documentation page in one
// file, for AI tools that read a whole site at once.
import type { APIRoute } from 'astro';
import { facts, groupedDocs, pageUrl, plainBody, summary, textResponse } from '../lib/llms';

export const GET: APIRoute = async () => {
  const parts = ['# Tuff', '', `> ${summary}`, '', ...facts.map((fact) => `- ${fact}`), ''];
  for (const group of await groupedDocs()) {
    for (const doc of group.docs) {
      if (doc.id === 'changelog') continue;
      parts.push('---', '', `# ${doc.data.title}`, '', `Source: ${pageUrl(doc)}`, '');
      if (doc.data.description) parts.push(`> ${doc.data.description}`, '');
      parts.push(plainBody(doc), '');
    }
  }
  return textResponse(parts.join('\n'));
};
