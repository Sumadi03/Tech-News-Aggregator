import { fetchNewsByTopic } from "@/lib/api";
import NewsCard from "@/components/NewsCard";

export default async function TopicPage({ params }: { params: { topic: string } }) {
  const articles = await fetchNewsByTopic(params.topic);

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold capitalize mb-8 text-gray-900 dark:text-white">
        {params.topic} News
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.length > 0 ? (
          articles.map((article, i) => (
            <NewsCard key={i} article={article} />
          ))
        ) : (
          <p>No articles found.</p>
        )}
      </div>
    </main>
  );
}
