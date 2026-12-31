import { createSection } from "@/components/section";
import { grabPostsFromServer } from "@/utils/posts";

export async function getStaticProps() {
  return { props: { posts: await grabPostsFromServer("/pages/idees/articles") } };
}

export default createSection({
  title: "Idées",
  color: "#a45cff",
  shape: "!",
  intro: (
    <>
      J&apos;ai la fâcheuse tendance à multiplier les idées et à démarrer des projets personnels qui n&apos;aboutissent pas.<br />
      Cette partie du blog est dédiée à la mise à profit du temps passé à faire de la conception et de la réalisation.
    </>
  ),
});
