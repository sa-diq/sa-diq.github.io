// Splits rendered case-study HTML at each <h2> into numbered <section>s,
// and returns the headings for the "On this page" list.
// Doing this on the finished HTML keeps case studies as plain Markdown:
// a "## Heading" starts a new section.
export interface Heading { id: string; text: string }

const stripTags = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
const slug = (s: string) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function sectionise(html: string): { html: string; headings: Heading[] } {
  const parts = html.split(/(?=<h2[\s>])/);
  const intro = parts[0].startsWith('<h2') ? '' : parts.shift()!;
  const total = String(parts.length).padStart(2, '0');
  const headings: Heading[] = [];
  const sections = parts.map((part, i) => {
    const m = part.match(/^<h2[^>]*>([\s\S]*?)<\/h2>/)!;
    const text = stripTags(m[1]);
    const id = slug(text);
    headings.push({ id, text });
    const n = String(i + 1).padStart(2, '0');
    const body = part.slice(m[0].length);
    return `<section id="${id}" aria-labelledby="${id}-h"><p class="label">${n} / ${total}</p><h2 id="${id}-h" class="heading">${m[1]}</h2>${body}</section>`;
  });
  return { html: intro + sections.join(''), headings };
}
