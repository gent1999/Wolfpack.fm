// Shared helpers for article previews (homepage). There is no separate
// excerpt field in the schema, so preview text is derived from the Markdown.

export function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

export function stripMarkdown(markdown) {
  return (markdown || '')
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/[#*_`>~]/g, '')
    .replace(/\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function makeExcerpt(content, length = 110) {
  const text = stripMarkdown(content);
  if (!text) return '';
  if (text.length <= length) return text;
  const truncated = text.slice(0, length);
  const cut = truncated.lastIndexOf(' ');
  return `${truncated.slice(0, cut > length * 0.55 ? cut : length)}…`;
}
