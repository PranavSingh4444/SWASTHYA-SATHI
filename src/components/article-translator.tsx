"use client";

import { Separator } from "@/components/ui/separator";

type ArticleTranslatorProps = {
  articleContent: string;
  translatedContent: string | null;
  selectedLanguage: string;
};

export default function ArticleTranslator({ articleContent, translatedContent, selectedLanguage }: ArticleTranslatorProps) {

  return (
    <div>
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
