import DOMPurify from "dompurify";

export function stripHtml(html: string) {
  // Supprime toutes les balises HTML
  const clean = DOMPurify.sanitize(html, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
  return clean;
}
