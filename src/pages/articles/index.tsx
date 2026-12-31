import { createSection } from "@/components/section";
import { grabAllPosts } from "@/utils/posts";

export async function getStaticProps() {
  return { props: { posts: await grabAllPosts() } };
}

export default createSection({
  title: "Tous les articles",
  color: "#2fe39a",
  shape: "L",
  intro: (
    <>
      Projets, technos, idées et divers, du plus récent au plus ancien.
    </>
  ),
});
