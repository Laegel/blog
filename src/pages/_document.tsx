import { Html, Head, Main, NextScript } from "next/document";

import { THEME_KEY } from "@/components/theme-button";
import { withBase } from "@/utils/links";

// Runs before the first paint, so light mode doesn't flash dark.
const applyTheme = `try{if(localStorage.getItem("${THEME_KEY}")==="light")document.documentElement.dataset.theme="light"}catch{}`;

export default function Document() {
  return (
    <Html lang="fr" data-theme="dark">
      <Head>
        <link rel="icon" type="image/svg+xml" href={withBase("/icon.svg")} />
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
