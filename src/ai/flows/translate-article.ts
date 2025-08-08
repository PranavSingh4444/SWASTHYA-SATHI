// This file is machine-generated - edit with care!
'use server';
/**
 * @fileOverview A flow to translate articles from English to a specified language.
 *
 * - translateArticle - A function that translates the article content.
 * - TranslateArticleInput - The input type for the translateArticle function.
 * - TranslateArticleOutput - The return type for the translateArticle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateArticleInputSchema = z.object({
  articleContent: z.string().describe('The content of the article to be translated.'),
  targetLanguage: z.string().describe('The language to which the article should be translated.'),
});

export type TranslateArticleInput = z.infer<typeof TranslateArticleInputSchema>;

const TranslateArticleOutputSchema = z.object({
  translatedContent: z.string().describe('The translated content of the article.'),
});

export type TranslateArticleOutput = z.infer<typeof TranslateArticleOutputSchema>;

export async function translateArticle(input: TranslateArticleInput): Promise<TranslateArticleOutput> {
  return translateArticleFlow(input);
}

const translateArticlePrompt = ai.definePrompt({
  name: 'translateArticlePrompt',
  input: {schema: TranslateArticleInputSchema},
  output: {schema: TranslateArticleOutputSchema},
  prompt: `Translate the following article content to {{targetLanguage}}:\n\n{{{articleContent}}}`,
});

const translateArticleFlow = ai.defineFlow(
  {
    name: 'translateArticleFlow',
    inputSchema: TranslateArticleInputSchema,
    outputSchema: TranslateArticleOutputSchema,
  },
  async input => {
    const {output} = await translateArticlePrompt(input);
    return output!;
  }
);
