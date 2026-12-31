import Head from "next/head";
import type { ReactNode } from "react";

import Posts from "@/components/posts";
import Scene from "@/components/scene";
import type { PostsSource } from "@/types";

type Options = { title: string; color: string; shape: string; intro: ReactNode };

/** A page that lists articles: the three categories, and all of them together. */
export const createSection = ({ title, color, shape, intro }: Options) => {
  const Section = ({ posts }: PostsSource) => (
    <div className="wrap page">
      <Posts posts={posts} />
    </div>
  );
  Section.Hero = function Hero() {
    return (
      <div className="wrap hero small">
        <Head>
          <title>{`${title} - Laegel`}</title>
        </Head>
        <Scene color={color} shape={shape} />
        <div className="copy">
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
      </div>
    );
  };
  return Section;
};
