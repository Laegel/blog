import Head from "next/head";
import { useRouter } from "next/router";

import Comments from "@/components/comments";
import Scene from "@/components/scene";
import { projects } from "@/projects";
import type { Post } from "@/types";

const Article = ({ post }: { post: Post }) => {
  const { asPath } = useRouter();

  return (
    <>
      <article className="prose" dangerouslySetInnerHTML={{ __html: post.content }} />
      <Comments key={asPath.split("#")[0]} />
    </>
  );
};

Article.Hero = function Hero({ post }: { post: Post }) {
  const project = projects.find(({ id }) => id === post.project);
  return (
    <div className="wrap hero small">
      <Head>
        <title>{`${post.title} - Laegel`}</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
      </Head>
      <Scene color={post.color} shape={post.shape} />
      <div className="copy">
        <h1>{post.title}</h1>
        <p>
          {project && `${project.name}, `}
          {post.created}
          {post.updated && post.updated !== post.created && ` (mis à jour le ${post.updated})`}
        </p>
      </div>
    </div>
  );
};

export default Article;
