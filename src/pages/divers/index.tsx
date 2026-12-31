import { createSection } from "@/components/section";
import { grabPostsFromServer } from "@/utils/posts";

export async function getStaticProps() {
  return { props: { posts: await grabPostsFromServer("/pages/divers/articles") } };
}

export default createSection({
  title: "Divers",
  color: "#0cb870",
  shape: "&",
  intro: (
    <>
      Ici, je compte porter un regard critique sur le métier, ses avantages et
      inconvénients, ses normes, ses dérives.
      <br />
      Je n&apos;aborderai pas de sujets sous l&apos;angle technique, plutôt
      philosophique et traiterai davantage des à-côtés.
    </>
  ),
});
