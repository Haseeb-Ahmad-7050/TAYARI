import { describe, expect, it } from "vitest";
import { sanitizeHtml, sanitizeText } from "./sanitize.js";

describe("sanitizeHtml", () => {
  it("allows safe tags", () => {
    const input = "<p>Hello <strong>world</strong></p>";
    expect(sanitizeHtml(input)).toBe("<p>Hello <strong>world</strong></p>");
  });

  it("removes dangerous tags and their content", () => {
    const input = "<script>alert(1)</script><p>Safe</p>";
    // script tag and its content are removed for security
    expect(sanitizeHtml(input)).toBe("<p>Safe</p>");
  });

  it("removes dangerous attributes and tags with dangerous href", () => {
    const input = '<a href="javascript:alert(1)" onclick="evil()">Link</a>';
    const result = sanitizeHtml(input);
    expect(result).not.toContain("javascript:");
    expect(result).not.toContain("onclick");
    // The anchor tag is removed entirely because href is dangerous
    expect(result).toBe("");
  });

  it("allows safe attributes", () => {
    const input = '<span class="test" style="color: red">Text</span>';
    expect(sanitizeHtml(input)).toBe('<span class="test" style="color: red">Text</span>');
  });

  it("handles nested elements", () => {
    const input = "<div><p><span>Nested</span></p></div>";
    expect(sanitizeHtml(input)).toBe("<div><p><span>Nested</span></p></div>");
  });

  it("removes unknown tags and their content", () => {
    const input = "<unknown>Content</unknown>";
    // unknown tags and their content are removed for security
    expect(sanitizeHtml(input)).toBe("");
  });

  it("respects custom allowed tags", () => {
    const input = "<custom>Test</custom><p>Allowed</p>";
    const result = sanitizeHtml(input, { allowedTags: ["p", "custom"] });
    expect(result).toBe("<custom>Test</custom><p>Allowed</p>");
  });
});

describe("sanitizeText", () => {
  it("escapes HTML entities for safe display", () => {
    const input = "<script>alert(1)</script>";
    // Text is escaped for safe display in text context
    expect(sanitizeText(input)).toBe("&lt;script&gt;alert(1)&lt;/script&gt;");
  });

  it("handles quotes and special characters", () => {
    const input = '"Hello" & \'World\'';
    // Special characters are escaped
    expect(sanitizeText(input)).toBe('"Hello" &amp; \'World\'');
  });
});
