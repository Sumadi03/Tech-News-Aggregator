
//internal article format used in components
//and pages, exported for use in other files
//this is not the same as the raw data from the API
export type ArticleType = {
  title: string;
  description: string;
  url: string;
  image: string;
  publishedAt: string;
};


//structure of articles coming directly from the GNews API.
type RawGNewsArticle = {
  title: string;
  description: string;
  url: string;
  image: string;
  publishedAt: string;
};

export async function fetchNewsByTopic(topic: string): Promise<ArticleType[]> {
  const apiKey = process.env.GNEWS_API_KEY;

  if (!apiKey) {
    console.error("Missing GNEWS_API_KEY in .env.local");
    return [];
  }

  const url = `https://gnews.io/api/v4/top-headlines?topic=${topic}&lang=en&token=${apiKey}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (!data.articles) return [];

    return data.articles.map((article: RawGNewsArticle) => ({
      title: article.title,
      description: article.description,
      url: article.url,
      image: article.image,
      publishedAt: article.publishedAt,
    }));
  } catch (err) {
    console.error("Failed to fetch articles:", err);
    return [];
  }
}
