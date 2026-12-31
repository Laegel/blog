import type { NextPage } from "next";
import type { AppProps } from "next/app";
import { type ComponentType, useEffect, useRef } from "react";

import "@fontsource-variable/rethink-sans";
import "@/styles/globals.css";
import { glossarize } from "@/utils/glossarize";
import glossary from "@/glossary";
import Board from "@/components/board";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

// Pages bring their own Hero, shown over the board. The board itself stays from page to page.
type Props = AppProps & { Component: NextPage<any> & { Hero?: ComponentType<any> } };

export default function App({ router, Component, pageProps }: Props) {
  const page = router.asPath.split("#")[0];
  const root = useRef<HTMLDivElement>(null);
  const { Hero } = Component;

  useEffect(() => {
    const glossaryApp = glossarize(glossary, { domRoot: root.current! });
    return () => glossaryApp.destroy();
  }, [page]);

  return (
    <div ref={root}>
      <div className="top dark">
        <Board />
        <Navbar />
        {Hero && <Hero key={page} {...pageProps} />}
      </div>
      <main>
        <Component {...pageProps} />
      </main>
      <Footer />
    </div>
  );
}
