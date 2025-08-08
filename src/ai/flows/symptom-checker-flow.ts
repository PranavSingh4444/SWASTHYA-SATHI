'use server';
/**
 * @fileOverview A symptom checker AI flow.
 *
 * - symptomChecker - A function that analyzes user-reported symptoms.
 * - SymptomCheckerInput - The input type for the symptomChecker function.
 * - SymptomCheckerOutput - The return type for the symptomChecker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SymptomCheckerInputSchema = z.object({
  symptoms: z.string().describe('A description of the user\'s symptoms.'),
});
export type SymptomCheckerInput = z.infer<typeof SymptomCheckerInputSchema>;

const SymptomCheckerOutputSchema = z.object({
  possibleConditions: z.array(z.string()).describe('A list of possible conditions based on the symptoms.'),
  recommendation: z.string().describe('Recommended next steps for the user.'),
  disclaimer: z.string().describe('A disclaimer that this is not a substitute for professional medical advice.'),
});
export type SymptomCheckerOutput = z.infer<typeof SymptomCheckerOutputSchema>;

export async function symptomChecker(input: SymptomCheckerInput): Promise<SymptomCheckerOutput> {
  return symptomCheckerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'symptomCheckerPrompt',
  input: {schema: SymptomCheckerInputSchema},
  output: {schema: SymptomCheckerOutputSchema},
  prompt: `You are a helpful medical assistant AI. A user is reporting symptoms.
  Based on the symptoms provided, identify a few possible conditions.
  Provide a clear recommendation for the user, such as consulting a doctor.
  ALWAYS include a disclaimer that you are an AI and not a medical professional, and the user should consult a real doctor.

  Symptoms: {{{symptoms}}}`,
});

const symptomCheckerFlow = ai.defineFlow(
  {
    name: 'symptomCheckerFlow',
    inputSchema: SymptomCheckerInputSchema,
    outputSchema: SymptomCheckerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
