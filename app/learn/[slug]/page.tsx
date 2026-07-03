import { articles, getArticle } from "@/lib/data/articles";
import ArticleView from "./article-view";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-5xl">🌸</p>
        <h1 className="mt-4 text-2xl font-extrabold">Article not found</h1>
      </div>
    );
  }
  return <ArticleView article={article} />;
}
