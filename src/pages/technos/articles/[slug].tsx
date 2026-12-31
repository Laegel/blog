import { grabPostFromServer, grabPostsFromServer } from "@/utils/posts";

export { default } from "@/components/article";

export async function getStaticPaths() {
  const posts = await grabPostsFromServer("/pages/technos/articles");
  return { paths: posts.map((post) => "/" + post.path), fallback: false };
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  return {
    props: {
      post: await grabPostFromServer(`/pages/technos/articles/${params.slug}.md`),
    },
  };
}
