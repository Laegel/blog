export type PostMeta = {
  title: string;
  project: string | null; // an id from projects.tsx
  color: string;
  shape: string;
  path: string;
  excerpt: string;
  created: string;
  updated: string | null;
  sortKey: number;
};

export type Post = PostMeta & { content: string };

export type PostsSource = {
  posts: PostMeta[];
};
