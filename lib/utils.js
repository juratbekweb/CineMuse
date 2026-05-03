import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import slugify from 'slugify';
import readingTime from 'reading-time';
import { marked } from 'marked';
import DOMPurify from 'isomorphic-dompurify';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function makeSlug(text) {
  return slugify(text, { lower: true, strict: true, trim: true });
}

export function formatDate(date) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateShort(date) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getReadingTime(content) {
  return readingTime(content || '').text;
}

export function makeExcerpt(content, maxLen = 160) {
  if (!content) return '';
  const plain = content
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#*_>`~\[\]()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= maxLen) return plain;
  return plain.slice(0, maxLen).replace(/\s+\S*$/, '') + '…';
}

// Auto-link first occurrence of internal keywords in HTML for SEO internal linking.
export function autoInternalLinks(html, linkMap = []) {
  if (!html || !linkMap.length) return html;
  let result = html;
  const used = new Set();
  for (const { keyword, href } of linkMap) {
    if (used.has(keyword.toLowerCase())) continue;
    const re = new RegExp(`(?<![\\w>])(${escapeRegex(keyword)})(?![\\w<])`, 'i');
    if (re.test(result)) {
      result = result.replace(re, `<a href="${href}" class="text-accent hover:underline font-medium">$1</a>`);
      used.add(keyword.toLowerCase());
    }
  }
  return result;
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Convert markdown to safe HTML.
export function renderMarkdown(md) {
  if (!md) return '';
  marked.setOptions({ gfm: true, breaks: true });
  const raw = marked.parse(md);
  return DOMPurify.sanitize(raw, {
    ADD_ATTR: ['target', 'rel'],
  });
}
