import NewsCard from "./NewsCard";

export default function NewsLists({ newsArticles }) {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-8">Latest Stories</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsArticles?.length > 0 &&
          newsArticles?.map((news) => (
            <NewsCard key={news.article_id} news={news} />
          ))}
      </div>
    </section>
  );
}
