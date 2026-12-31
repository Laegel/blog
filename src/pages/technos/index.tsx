import { createSection } from "@/components/section";
import { grabPostsFromServer } from "@/utils/posts";

export async function getStaticProps() {
  return { props: { posts: await grabPostsFromServer("/pages/technos/articles") } };
}

export default createSection({
  title: "Technos",
  color: "#39b1a7",
  shape: "</>",
  intro: (
    <>
      La veille technologique est un aspect important du métier de
      développeur. Il est nécessaire de se tenir à jour, de connaître un
      minimum les nouveautés afin d&apos;aiguiser ses compétences pour proposer des
      solutions mieux adaptées en fonction des besoins. Je relaierai ici
      certaines news, rédigerai des tests de technologies (langages,
      bibliothèques, frameworks, ...) afin de donner mon avis sur un sujet
      souvent trop négligé : l&apos;expérience développeur.
    </>
  ),
});
