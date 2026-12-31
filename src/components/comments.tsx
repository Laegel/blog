import { useEffect, useRef } from "react";

const Comments = () => {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current!;
    const script = document.createElement("script");
    Object.entries({
      src: "https://giscus.app/client.js",
      "data-repo": "laegel/blog",
      "data-repo-id": "R_kgDOGmGGhw",
      "data-category-id": "DIC_kwDOGmGGh84CAjnf",
      "data-mapping": "pathname",
      "data-lang": "fr",
      "data-theme": document.documentElement.dataset.theme!,
      crossorigin: "anonymous",
      async: "",
    }).forEach(([name, value]) => script.setAttribute(name, value));
    element.appendChild(script);

    return () => element.replaceChildren();
  }, []);

  return <section ref={root} className="comments" aria-label="Commentaires" />;
};

export default Comments;
