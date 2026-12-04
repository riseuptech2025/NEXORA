import DOMPurify from 'dompurify';

export function sanitizeRichText(html) {
  return DOMPurify.sanitize(html || '', {
    USE_PROFILES: { html: true },
    ADD_ATTR: ['target', 'rel'],
  });
}

export function getRichTextPlainText(html) {
  const parsed = document.createElement('div');
  parsed.innerHTML = sanitizeRichText(html);
  return parsed.textContent || '';
}
