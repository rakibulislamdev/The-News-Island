import { getTimeAgoShort } from "@/utils/getTimeAgoShort";
import Image from "next/image";
import Link from "next/link";

export default function NewsCard({ news }) {
  return (
    <Link href={`/news/${news.article_id}`}>
      <article className="bg-white rounded-lg shadow-sm overflow-hidden news-card">
        <Image
          src={news.image_url}
          alt="Technology news"
          className="w-full h-48 object-cover"
          width={640}
          height={384}
        />
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {news.category.map((cat) => `${cat.toUpperCase()} `)}
            </span>
            <span className="text-xs text-gray-500">
              {Math.floor(Math.random() * 5) + 1} min read
            </span>
          </div>
          <h3 className="text-xl font-medium mb-3 leading-tight">
            {news.title}
          </h3>
          <p className="text-gray-600 text-sm mb-4 leading-relaxed">
            {news.description.slice(0, 100)}...
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gray-200 rounded-full">
                <Image
                  className="rounded-full"
                  src={news.avatar}
                  alt={news.author}
                  width={24}
                  height={24}
                />
              </div>
              <span className="text-xs text-gray-500">{news.author}</span>
            </div>
            <span className="text-xs text-gray-400">
              {getTimeAgoShort(news.pubDate)}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
