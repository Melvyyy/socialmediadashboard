'use server';

/**
 * @fileOverview AI agent that summarizes weekly and monthly performance data into actionable insights.
 *
 * - summarizePerformance - A function that handles the summarization process.
 * - SummarizePerformanceInput - The input type for the summarizePerformance function.
 * - SummarizePerformanceOutput - The return type for the summarizePerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePerformanceInputSchema = z.object({
  weeklyData: z.string().describe('JSON string containing weekly performance data for all social platforms.'),
  monthlyData: z.string().describe('JSON string containing monthly performance data for all social platforms.'),
});
export type SummarizePerformanceInput = z.infer<typeof SummarizePerformanceInputSchema>;

const SummarizePerformanceOutputSchema = z.object({
  summary: z.string().describe('A summary of the weekly and monthly performance data with actionable insights.'),
});
export type SummarizePerformanceOutput = z.infer<typeof SummarizePerformanceOutputSchema>;

export async function summarizePerformance(input: SummarizePerformanceInput): Promise<SummarizePerformanceOutput> {
  return summarizePerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePerformancePrompt',
  input: {schema: SummarizePerformanceInputSchema},
  output: {schema: SummarizePerformanceOutputSchema},
  prompt: `You are a social media analytics expert. Analyze the provided weekly and monthly performance data and provide a summary with actionable insights for the social media manager.

Weekly Data: {{{weeklyData}}}

Monthly Data: {{{monthlyData}}}

Summary:`, // Added summary to the prompt
});

const summarizePerformanceFlow = ai.defineFlow(
  {
    name: 'summarizePerformanceFlow',
    inputSchema: SummarizePerformanceInputSchema,
    outputSchema: SummarizePerformanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
