"use server";

import { translateArticle, type TranslateArticleInput } from "@/ai/flows/translate-article";

export async function translateArticleAction(input: TranslateArticleInput) {
    try {
        const output = await translateArticle(input);
        return output;
    } catch (error) {
        console.error("Translation failed:", error);
        return { translatedContent: "Sorry, translation failed. Please try again." };
    }
}
