import Head from "next/head";
import { useEffect } from "react";

import { target } from "@/board";

/** Gives the page its colour (every other colour derives from --accent) and the board its shape. */
const Scene = ({ color, shape }: { color: string; shape: string }) => {
  useEffect(() => {
    Object.assign(target, { color, shape });
  }, [color, shape]);

  return (
    <Head>
      <style key="accent">{`:root{--accent:${color}}`}</style>
    </Head>
  );
};

export default Scene;
