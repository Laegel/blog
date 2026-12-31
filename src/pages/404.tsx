import Head from "next/head";
import Link from "next/link";

import Scene from "@/components/scene";

const NotFound = () => null;

NotFound.Hero = function Hero() {
  return (
    <div className="wrap hero">
      <Head>
        <title>Page introuvable - Laegel</title>
      </Head>
      <Scene color="#ff6a3c" shape="404" />
      <div className="copy">
        <h1>Cette page n&apos;existe pas</h1>
        <p>Elle a peut-être changé d&apos;adresse.</p>
        <Link className="button" href="/articles">
          Voir tous les articles
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
