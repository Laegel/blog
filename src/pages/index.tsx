import Head from "next/head";
import Link from "next/link";
import { type CSSProperties, useState } from "react";

import Posts from "@/components/posts";
import Scene from "@/components/scene";
import { projects } from "@/projects";
import type { PostsSource } from "@/types";
import { grabAllPosts } from "@/utils/posts";

export async function getStaticProps() {
  return { props: { posts: await grabAllPosts() } };
}

const accent = (color: string) => ({ "--accent": color } as CSSProperties);

// The project with the newest article opens the page. Its band is not repeated further down.
const findFeatured = ({ posts }: PostsSource) => {
  const id = posts.find((post) => post.project)?.project;
  return projects.find((project) => project.id === id) ?? projects[0];
};

const Home = ({ posts }: PostsSource) => {
  const featured = findFeatured({ posts });
  return (
    <>
      <div id="projets">
        {projects
          .filter((project) => project !== featured)
          .map(({ id, name, color, pitch, picture, soon }) => (
            <section key={id} id={id} className="band dark" style={accent(color)}>
              <div className="wrap">
                {picture}
                <div>
                  <h2>{name}</h2>
                  <p>{pitch}</p>
                  <Posts posts={posts.filter((post) => post.project === id)} />
                  <ul className="posts soon">
                    {soon.map((title) => (
                      <li key={title}>
                        <span>
                          {title}
                          <small>à venir</small>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          ))}
      </div>
      <section className="wrap page">
        <h2>Avant ça</h2>
        <Posts posts={posts.filter((post) => !post.project)} />
        <p>
          <Link href="/articles">Tous les articles</Link>
        </p>
      </section>
    </>
  );
};

Home.Hero = function Hero({ posts }: PostsSource) {
  const featured = findFeatured({ posts });
  const [selected, select] = useState(featured);
  const post = posts.find(({ project }) => project === selected.id);

  return (
    <>
      <Head>
        <title>Laegel, Dev</title>
        <meta
          name="description"
          content="Le blog de Laegel : Songe, Skillcrafter, Steamglass et la VR sous Linux."
        />
      </Head>
      <Scene color={post?.color ?? selected.color} shape={post?.shape ?? selected.shape} />
      <div className="wrap hero">
        <div className="copy">
          <h1>{post?.title ?? selected.name}</h1>
          <p>{post?.excerpt ?? selected.pitch}</p>
          {post ? (
            <Link className="button" href={`/${post.path}`}>
              Lire l&apos;article
            </Link>
          ) : (
            <a className="button" href={`#${selected.id}`}>
              Voir le projet
            </a>
          )}
        </div>
      </div>
      <div className="wrap tiles" role="group" aria-label="Projets">
        {[featured, ...projects.filter((project) => project !== featured)].map((project) => (
          <button
            key={project.id}
            type="button"
            style={accent(project.color)}
            aria-pressed={project === selected}
            onClick={() => select(project)}
          >
            {project.name}
            <small>
              {posts.some((post) => post.project === project.id) ? "à lire" : "à découvrir"}
            </small>
          </button>
        ))}
      </div>
    </>
  );
};

export default Home;
