/**
 * Lightweight HTML sanitization for trusted content.
 * Only allows safe tags and attributes to prevent XSS.
 */

const DEFAULT_ALLOWED_TAGS = [
  'p', 'br', 'strong', 'em', 'u', 'b', 'i', 'span', 'div',
  'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'blockquote', 'code', 'pre'
];

const DEFAULT_ALLOWED_ATTRIBUTES = {
  '*': ['class'],
  'span': ['class', 'style'],
  'div': ['class', 'style'],
  'a': ['href', 'target', 'rel', 'class'],
};

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Sanitize an HTML string against an allowlist of tags and attributes.
 * @param {string} html
 * @param {{ allowedTags?: string[], allowedAttributes?: Record<string, string[]> }} [options]
 * @returns {string}
 */
export function sanitizeHtml(html, options = {}) {
  const allowedTags = options.allowedTags ?? DEFAULT_ALLOWED_TAGS;
  const allowedAttributes = options.allowedAttributes ?? DEFAULT_ALLOWED_ATTRIBUTES;

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  function sanitizeNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      return;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      const element = node;
      const tagName = element.tagName.toLowerCase();

      if (!allowedTags.includes(tagName)) {
        // Completely remove disallowed elements (including their content)
        element.remove();
        return;
      }

      // Sanitize attributes
      const allowedAttrs = allowedAttributes[tagName] || allowedAttributes['*'] || [];
      const attrsToRemove = [];
      element.getAttributeNames().forEach(attr => {
        if (!allowedAttrs.includes(attr.toLowerCase())) {
          attrsToRemove.push(attr);
        }
      });
      attrsToRemove.forEach(attr => element.removeAttribute(attr));

      // Sanitize href for links
      if (tagName === 'a' && element.hasAttribute('href')) {
        const href = element.getAttribute('href') || '';
        if (!href.startsWith('http://') && !href.startsWith('https://') && !href.startsWith('#') && !href.startsWith('/')) {
          element.removeAttribute('href');
        }
        element.setAttribute('target', '_blank');
        element.setAttribute('rel', 'noopener noreferrer');
      }
    }

    // Recursively sanitize children
    Array.from(node.childNodes).forEach(child => sanitizeNode(child));
  }

  Array.from(doc.body.childNodes).forEach(sanitizeNode);
  return doc.body.innerHTML;
}

/**
 * Escape HTML entities in plain text for safe display.
 * @param {string} text
 * @returns {string}
 */
export function sanitizeText(text) {
  return escapeHtml(text);
}
