"use client";

import { useState, useTransition } from "react";
import { translateArticleAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Languages, Loader2 } from "lucide-react";

type ArticleTranslatorProps = {
  articleContent: string;
};

const languages = [
  { value: "Hindi", label: "Hindi" },
  { value: "Bengali", label: "Bengali" },
  { value: "Tamil", label: "Tamil" },
  { value: "Telugu", label: "Telugu" },
  { value: "Marathi", label: "Marathi" },
  { value: "Gujarati", label: "Gujarati" },
  { value: "Kannada", label: "Kannada" },
  { value: "Malayalam", label: "Malayalam" },
  { value: "Punjabi", label: "Punjabi" },
  { value: "Urdu", label: "Urdu" },
];

export default function ArticleTranslator({ articleContent }: ArticleTranslatorProps) {
  const [translatedContent, setTranslatedContent] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  const handleTranslate = () => {
    if (!selectedLanguage) return;
    startTransition(async () => {
      const result = await translateArticleAction({ articleContent, targetLanguage: selectedLanguage });
      setTranslatedContent(result.translatedContent);
    });
  };

  return (
    <div>
      <div className="mb-4 space-y-4 rounded-lg border bg-muted/30 p-4">
        <div className="flex items-center gap-4">
          <Languages className="h-6 w-6 text-primary" />
          <h3 className="text-lg font-semibold">Translate Article</h3>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Select onValueChange={setSelectedLanguage} value={selectedLanguage}>
            <SelectTrigger>
              <SelectValue placeholder="Select a language" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={handleTranslate} disabled={isPending || !selectedLanguage}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Translating...
              </>
            ) : (
              "Translate"
            )}
          </Button>
        </div>
      </div>
      
      {translatedContent && (
        <>
        <div className="prose prose-lg mt-6 max-w-none rounded-lg bg-green-50 p-4 text-gray-800">
            <h3 className="font-bold text-green-800">Translated to {selectedLanguage}:</h3>
            <p>{translatedContent}</p>
        </div>
        <Separator className="my-8" />
        </>
      )}

      <div className="prose prose-lg mt-4 max-w-none">
        <h3 className="font-bold">Original Article (English):</h3>
        <p>{articleContent}</p>
      </div>

    </div>
  );
}
