
"use client";

import Image from "next/image";
import { notFound } from "next/navigation";
import { MainLayout } from "@/components/layout/main-layout";
import { articles } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import ArticleTranslator from "@/components/article-translator";
import { useState, useTransition } from "react";
import { translateArticleAction } from "@/app/actions";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Languages, Loader2 } from "lucide-react";

const languages = [
  { value: "Hindi", label: "Hindi" },
  { value: "Bengali", label: "Bengali" },
  { value: "Tamil", label: "Tamil" },
  { value: "Telugu", label: "Telugu" },
  { value: "Marathi", label: "Marathi" },
  { value: "Gujarati", label: "Gujarati" },
  { value: "Kannada", label: "Kannada" },
  { value: "Punjabi", label: "Punjabi" },
  { value: "Urdu", label: "Urdu" },
];

export default function ArticlePage({ params }: { params: { id: string } }) {
  const article = articles.find((a) => a.id === params.id);

  const [translatedContent, setTranslatedContent] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  if (!article) {
    notFound();
  }

  const handleTranslate = () => {
    if (!selectedLanguage) return;
    startTransition(async () => {
      const result = await translateArticleAction({ articleContent: article.content, targetLanguage: selectedLanguage });
      setTranslatedContent(result.translatedContent);
    });
  };
  
  const headerActions = (
    <div className="flex items-center gap-2">
       <Select onValueChange={setSelectedLanguage} value={selectedLanguage}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={handleTranslate} disabled={isPending || !selectedLanguage} size="sm">
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Languages className="h-4 w-4" />
            )}
            <span className="sr-only">Translate</span>
          </Button>
    </div>
  );

  return (
    <MainLayout title={article.category} showBackButton actions={headerActions}>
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
            <ArticleTranslator 
              articleContent={article.content} 
              translatedContent={translatedContent}
              selectedLanguage={selectedLanguage}
            />
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
