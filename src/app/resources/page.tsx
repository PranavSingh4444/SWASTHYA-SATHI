import Link from "next/link";
import Image from "next/image";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { articles } from "@/lib/data";

export default function ResourcesPage() {
  return (
    <MainLayout title="Health Resources">
      <div className="p-4">
        <div className="grid gap-6">
          {articles.map((article) => (
            <Link href={`/resources/${article.id}`} key={article.id}>
              <Card className="overflow-hidden shadow-lg transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:shadow-xl">
                <Image
                  src={article.image}
                  alt={article.title}
                  width={600}
                  height={200}
                  className="w-full object-cover"
                  data-ai-hint={article.dataAiHint}
                />
                <CardHeader>
                  <CardTitle>{article.title}</CardTitle>
                  <CardDescription>{article.category}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
