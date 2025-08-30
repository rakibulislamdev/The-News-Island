import FeaturedStory from "../components/FeaturedStory";
import NewsLists from "../components/NewsLists";

export default async function Home() {
  const news = await import("@/lib/data.json");
  const newsArticles = news?.default;

  return (
    <>
      <FeaturedStory />
      <NewsLists newsArticles={newsArticles} />
    </>
  );
}
