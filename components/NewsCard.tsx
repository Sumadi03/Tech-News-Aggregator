type Article = {
  title: string;
  description: string;
  url: string;
  image: string;
  publishedAt: string;
};

export default function NewsCard({ article }: { article: Article }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition overflow-hidden flex flex-col h-full">
      <img
        src={article.image}
        alt={article.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-lg font-semibold mb-2 line-clamp-2">{article.title}</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 flex-grow">
          {article.description}
        </p>
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
        >
          Read more →
        </a>
      </div>
    </div>
  );
}
