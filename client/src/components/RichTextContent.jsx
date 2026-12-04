import { sanitizeRichText } from '../lib/richText';

export default function RichTextContent({ html, className = '' }) {
  return (
    <div
      className={`post-rich-content ${className}`}
      dangerouslySetInnerHTML={{ __html: sanitizeRichText(html) }}
    />
  );
}
