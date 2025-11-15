'use server';

/**
 * @fileOverview An AI-powered content suggestion and optimal posting time generator for social media managers.
 *
 * - generateAiSuggestions - A function that generates content suggestions and posting times.
 * - GenerateAiSuggestionsInput - The input type for the generateAiSuggestions function.
 * - GenerateAiSuggestionsOutput - The return type for the generateAiSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAiSuggestionsInputSchema = z.object({
  platform: z
    .enum(['Facebook', 'Instagram', 'X', 'LinkedIn', 'TikTok'])
    .describe('The social media platform for which to generate suggestions.'),
  topic: z.string().describe('The topic or theme for the content suggestions.'),
  pastPerformance: z
    .string()
    .optional()
    .describe(
      'A description of past content performance, including engagement metrics.'
    ),
  targetAudience: z.string().describe('The target audience for the content.'),
});
export type GenerateAiSuggestionsInput = z.infer<
  typeof GenerateAiSuggestionsInputSchema
>;

const GenerateAiSuggestionsOutputSchema = z.object({
  contentSuggestions: z
    .array(z.string())
    .describe('AI-generated content suggestions.'),
  optimalPostingTimes: z
    .array(z.string())
    .describe(
      'AI-predicted optimal posting times based on audience activity.'
    ),
  reasoning: z
    .string()
    .optional()
    .describe('Reasoning behind the content suggestions and posting times.'),
});
export type GenerateAiSuggestionsOutput = z.infer<
  typeof GenerateAiSuggestionsOutputSchema
>;

export async function generateAiSuggestions(
  input: GenerateAiSuggestionsInput
): Promise<GenerateAiSuggestionsOutput> {
  return generateAiSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAiSuggestionsPrompt',
  input: {schema: GenerateAiSuggestionsInputSchema},
  output: {schema: GenerateAiSuggestionsOutputSchema},
  prompt: `You are a social media expert, skilled in creating engaging content and predicting optimal posting times.

  Based on the following information, generate content suggestions and optimal posting times for the specified platform.

  Platform: {{{platform}}}
  Topic: {{{topic}}}
  Target Audience: {{{targetAudience}}}
  Past Performance: {{{pastPerformance}}}

  Consider the platform, topic, target audience, and past performance to create content suggestions and suggest optimal posting times. Take into account social media trends to inform reasoning.
`,
});

const generateAiSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateAiSuggestionsFlow',
    inputSchema: GenerateAiSuggestionsInputSchema,
    outputSchema: GenerateAiSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
