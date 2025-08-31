import { getTimeAgoShort } from "@/utils/getTimeAgoShort";
import { BookmarkIcon, ReadIcon, ShareIcon } from "@/utils/svg";
import Image from "next/image";
import Link from "next/link";
import NotFound from "./NotFound";
import { getDictionary } from "../[lang]/dictionaries";

export default async function NewsDetails({ id, lang }) {
  const newsData = await import("@/lib/data.json");
  const newsDataDefault = newsData?.default;
  const newsDetails = newsDataDefault.find((news) => news.article_id === id);
  const dictionary = await getDictionary(lang);

  if (!newsDetails) {
    return <NotFound id={id} />;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <article className="lg:col-span-3">
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal leading-tight mb-6">
            {newsDetails.title}
          </h1>
        </header>

        <div className="mb-8">
          <Image
            src={newsDetails.image_url}
            alt="Ferris wheel against sky"
            className="w-full h-auto rounded-lg shadow-sm"
            width={10}
            height={10}
          />
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-lg leading-relaxed mb-6">{newsDetails.content}</p>
          <p className="text-lg leading-relaxed mb-8">
            {newsDetails.description}
          </p>
        </div>

        <div className="flex items-center space-x-6 mb-8">
          <button className="flex items-center space-x-2 text-sm hover:text-gray-600 transition-colors">
            <ShareIcon />
            <span>Share</span>
          </button>
          <button className="flex items-center space-x-2 text-sm hover:text-gray-600 transition-colors">
            <BookmarkIcon />
            <span>Bookmark</span>
          </button>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <ReadIcon />
            <span>
              {" "}
              {Math.floor(Math.random() * 5) + 1} {dictionary.read_time}
            </span>
          </div>
        </div>
      </article>
      {/* Sidebar */}
      <aside className="lg:col-span-1">
        <div className="sticky top-8 space-y-6">
          {/* Author Info */}
          <div>
            <h3 className="text-lg font-medium mb-2">{newsDetails.author}</h3>
            <p className="text-sm text-gray-600 mb-4">
              {getTimeAgoShort(newsDetails.pubDate)}
            </p>
          </div>
          {/* Comments */}
          <div>
            <p className="text-lg font-medium mb-2">
              {newsDetails.comments} {dictionary.comments}
            </p>
            <Link
              href="#"
              className="text-sm text-gray-600 hover:text-black transition-colors"
            >
              Join the discussion
            </Link>
          </div>
          {/* Category */}
          <div>
            <p className="text-sm text-gray-600 mb-1">
              {newsDetails.category.map(
                (cat) => `${cat.charAt(0).toUpperCase() + cat.slice(1)}`
              )}
            </p>
            <p className="font-medium">Acute Social Issues</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
