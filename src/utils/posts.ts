import { promises as fs } from "fs";
import { cwd } from "process";

import { safeLoadFront } from "yaml-front-matter";
import strip from "remove-markdown";

import type { Post, PostMeta } from "@/types";
import { projects } from "@/projects";
import { toFrenchFormat } from "./date";
import { render } from "@/markdown";

export const toArray = async (
  posts: any[],
  root: string
): Promise<PostMeta[]> => {
  const items = [];
  for (const post of posts) {
    items.push(await readPostFromServer(root + post));
  }
  items.sort((item1, item2) => item2.sortKey - item1.sortKey);
  return items;
};

export const grabPostsFromServer = async (path: string) => {
  const absolutePath = await fs.realpath(cwd() + "/src" + path);
  return toArray(
    await (
      await fs.readdir(absolutePath)
    ).filter((path) => path.endsWith(".md")),
    absolutePath + "/"
  );
};

export const grabAllPosts = async () =>
  (
    await Promise.all(
      ["technos", "idees", "divers"].map((category) =>
        grabPostsFromServer(`/pages/${category}/articles`)
      )
    )
  )
    .flat()
    .sort((post1, post2) => post2.sortKey - post1.sortKey);

export const grabPostFromServer = async (path: string): Promise<Post> => {
  const absolutePath = await fs.realpath(cwd() + "/src" + path);

  return {
    ...(await readPostFromServer(absolutePath)),
    content: await render(absolutePath),
  };
};

export const readPostFromServer = async (path: string): Promise<PostMeta> => {
  const { __content, ...meta } = safeLoadFront(
    await fs.readFile(path, { encoding: "utf-8" })
  );

  const project = projects.find(({ id }) => id === meta.project);
  if (meta.project && !project) {
    throw new Error(`${path}: unknown project "${meta.project}"`);
  }
  const color = "color" in meta ? meta.color : project?.color ?? "#2fe39a";
  if (!/^#[0-9a-f]{6}$/i.test(color)) {
    throw new Error(`${path}: write the colour in quotes, like color: "#2fe39a"`);
  }

  return {
    title: meta.title,
    project: project?.id ?? null,
    color,
    shape: String(meta.shape ?? project?.shape ?? meta.title[0]),
    path: path.split("/").slice(-3).join("/").replace(".md", ""),
    excerpt: meta.description ?? strip(__content).substring(0, 90) + "...",
    created: toFrenchFormat(meta.created),
    updated: meta.updated ? toFrenchFormat(meta.updated) : null,
    sortKey: meta.created.getTime(),
  };
};
