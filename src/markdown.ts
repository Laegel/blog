import { promises as fs } from "fs";
import { safeLoadFront } from "yaml-front-matter";
import { marked } from "marked";
import hljs from "highlight.js";
import unescape from "unescape";

import { withBase } from "@/utils/links";

const util = {
  isPlainObject(a: any): a is Record<string, any> {
    return (
      typeof a === "object" &&
      a !== null &&
      Object.getPrototypeOf(a) === Object.prototype
    );
  },
  isFunction(a: any): a is Function {
    return typeof a === "function";
  },
  isLikelyHttpURL(s: string): boolean {
    const p = s.slice(0, 8).toLowerCase();
    return p === "https://" || p.slice(0, 7) === "http://";
  },
  isString(a: any): a is string {
    return typeof a === "string";
  },
  trimPrefix(s: string, prefix: string): string {
    if (prefix !== "" && s.startsWith(prefix)) {
      return s.slice(prefix.length);
    }
    return s;
  },
  trimSuffix(s: string, suffix: string): string {
    if (suffix !== "" && s.endsWith(suffix)) {
      return s.slice(0, -suffix.length);
    }
    return s;
  },
};

const reCodeTag = /<code class="language\-([^"]+)">([\s\S]+?)<\/code>/g;

const renderer = {
  link: (href: string, _title: string, text: string) =>
    (href.startsWith("/")
      ? `<a href="${withBase(href)}">`
      : `<a target="_blank" rel="noreferrer noopener nofollow" href="${href}">`) +
    text +
    "</a>",
};
marked.use({ renderer });

export const markdownResolver = (specifier: string) => {
  let pagePath = util.trimPrefix(
    specifier.replace(/\.(md|markdown)$/i, ""),
    "/pages"
  );
  let isIndex = pagePath.endsWith("/index");
  if (isIndex) {
    pagePath = util.trimSuffix(pagePath, "/index");
    if (pagePath === "") {
      pagePath = "/";
    }
  }
  return { asPage: { path: pagePath, isIndex } };
};

export const render = async (path: string) => {
  const content = await fs.readFile(path, { encoding: "utf-8" });
  const { __content, ...meta } = safeLoadFront(content);

  let html: string = marked.parse(__content);

  html = html.replace(reCodeTag, (_, language, code) => {
    const h = hljs.highlight(unescape(code), { language }).value;
    return `<code class="language-${language} hljs">${h}</code>`;
  });

  if (meta.image) {
    html = `<img alt="" width="${meta.image_width || "auto"}" src="${withBase(
      `/images/${meta.image}`
    )}"/>${html}`;
  }

  return html;
};
