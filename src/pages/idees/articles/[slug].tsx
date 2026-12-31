import { grabPostFromServer, grabPostsFromServer } from "@/utils/posts";

export { default } from "@/components/article";

export async function getStaticPaths() {
  const posts = await grabPostsFromServer("/pages/idees/articles");
  return { paths: posts.map((post) => "/" + post.path), fallback: false };
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  return {
    props: {
      post: await grabPostFromServer(`/pages/idees/articles/${params.slug}.md`),
    },
  };
}
