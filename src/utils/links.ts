// next/link adds the base path itself. This is for the rest: images, and links written in Markdown.
export const withBase = (path: string) => (process.env.BASE_PATH ?? "") + path;
