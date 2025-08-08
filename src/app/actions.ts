"use server";

import { translateArticle, type TranslateArticleInput } from "@/ai/flows/translate-article";
import { symptomChecker, type SymptomCheckerInput } from "@/ai/flows/symptom-checker-flow";

export async function translateArticleAction(input: TranslateArticleInput) {
    try {
        const output = await translateArticle(input);
        return output;
    } catch (error) {
        console.error("Translation failed:", error);
        return { translatedContent: "Sorry, translation failed. Please try again." };
    }
}

export async function symptomCheckerAction(input: SymptomCheckerInput) {
    try {
        const output = await symptomChecker(input);
        return output;
    } catch (error) {
        console.error("Symptom analysis failed:", error);
        return {
            possibleConditions: [],
            recommendation: "Sorry, the analysis failed. Please try again or consult a doctor if symptoms persist.",
            disclaimer: "This tool is for informational purposes only and is not a substitute for professional medical advice."
        };
    }
}
