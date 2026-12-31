import Link from "next/link";
import type { CSSProperties } from "react";

import type { PostMeta } from "@/types";

const Posts = ({ posts }: { posts: PostMeta[] }) => (
  <ul className="posts">
    {posts.map((post) => (
      <li key={post.path} style={{ "--accent": post.color } as CSSProperties}>
        <Link href={`/${post.path}`}>
          {post.title}
          <small>{post.created}</small>
        </Link>
      </li>
    ))}
  </ul>
);

export default Posts;
