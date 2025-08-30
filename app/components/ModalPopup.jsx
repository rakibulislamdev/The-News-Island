import Image from "next/image";
import { BookmarkIcon, ReadIcon, ShareIcon } from "@/utils/svg";
import NotFound from "./NotFound";

export default async function ModalPopup({ id }) {
  const newsData = await import("@/lib/data.json");
  const newsDataDefault = newsData?.default;
  const news = newsDataDefault.find((item) => item.article_id === id);

  if (!news) {
    return <NotFound id={id} />;
  }

  return (
    <div className="fixed inset-0 bg-black/50 h-screen z-50">
      <article className="max-w-4xl mx-auto h-screen px-4 pb-8 bg-white text-black rounded-md shadow-lg relative z-50 mt-8 overflow-scroll">
        <header className="mb-8 sticky top-0 bg-white z-10 pt-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal leading-tight mb-6">
            {news.title}
          </h1>
        </header>
        {/* Article Image */}
        <div className="mb-8">
          <Image
            src={news.image_url}
            alt="Ferris wheel against sky"
            className="w-full h-auto rounded-lg shadow-sm"
            width={800}
            height={600}
          />
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-lg leading-relaxed mb-6">{news.content}</p>
          <p className="text-lg leading-relaxed mb-8">{news.description}</p>
          <p className="text-lg leading-relaxed mb-6">
            {news.category.map(
              (cat) => `${cat.charAt(0).toUpperCase() + cat.slice(1)}`
            )}
          </p>
        </div>
        {/* Social Actions */}
        <div className="flex items-center space-x-6 mb-8">
          <button className="flex items-center space-x-2 text-sm hover:text-gray-600 transition-colors">
            <ShareIcon />
            <span>Share</span>
          </button>
          <button className="flex items-center space-x-2 text-sm hover:text-gray-600 transition-colors">
            <BookmarkIcon />
            <span>Bookmark</span>
          </button>
          <div className="flex items-center space-x-2 text-sm text-gray-600 text-wrap">
            <ReadIcon />
            <span> {Math.floor(Math.random() * 5) + 1} min read</span>
          </div>
        </div>
      </article>
    </div>
  );
}
