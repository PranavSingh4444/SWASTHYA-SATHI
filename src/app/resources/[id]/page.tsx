import Image from "next/image";
import { notFound } from "next/navigation";
import { MainLayout } from "@/components/layout/main-layout";
import { articles } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import ArticleTranslator from "@/components/article-translator";

export default function ArticlePage({ params }: { params: { id: string } }) {
  const article = articles.find((a) => a.id === params.id);

  if (!article) {
    notFound();
  }

  return (
    <MainLayout title={article.category} showBackButton>
      <div className="p-4">
        <Card className="overflow-hidden shadow-xl">
          <Image
            src={article.image}
            alt={article.title}
            width={800}
            height={400}
            className="w-full object-cover"
            data-ai-hint={article.dataAiHint}
          />
          <CardContent className="p-6">
            <h1 className="mb-4 text-3xl font-bold text-primary-foreground">
              {article.title}
            </h1>
            <ArticleTranslator articleContent={article.content} />
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
