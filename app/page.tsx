import Link from "next/link";

const topics = ["technology", "science", "business", "sports", "world"];

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        Explore Tech News by Topic
      </h1>
      <div className="flex flex-wrap gap-4">
        {topics.map((topic) => (
          <Link
            key={topic}
            href={`/category/${topic}`}
            className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition"
          >
            {topic.toUpperCase()}
          </Link>
        ))}
      </div>
    </main>
  );
}
