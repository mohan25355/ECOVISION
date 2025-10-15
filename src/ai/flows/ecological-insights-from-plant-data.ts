'use server';
/**
 * @fileOverview Provides ecological insights based on plant data collected by the app.
 *
 * - getEcologicalInsights - A function that retrieves ecological insights from plant data.
 * - EcologicalInsightsInput - The input type for the getEcologicalInsights function.
 * - EcologicalInsightsOutput - The return type for the getEcologicalInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EcologicalInsightsInputSchema = z.object({
  plantData: z
    .string()
    .describe(
      'A detailed description of plant data, including species, location, and environmental conditions.'
    ),
});
export type EcologicalInsightsInput = z.infer<typeof EcologicalInsightsInputSchema>;

const EcologicalInsightsOutputSchema = z.object({
  ecologicalInsights: z
    .string()
    .describe('Ecological insights derived from the plant data.'),
});
export type EcologicalInsightsOutput = z.infer<typeof EcologicalInsightsOutputSchema>;

export async function getEcologicalInsights(
  input: EcologicalInsightsInput
): Promise<EcologicalInsightsOutput> {
  return ecologicalInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'ecologicalInsightsPrompt',
  input: {schema: EcologicalInsightsInputSchema},
  output: {schema: EcologicalInsightsOutputSchema},
  prompt: `You are an expert ecologist. Analyze the following plant data and provide ecological insights, including potential ecological relationships and biodiversity patterns.\n\nPlant Data: {{{plantData}}}`,
});

const ecologicalInsightsFlow = ai.defineFlow(
  {
    name: 'ecologicalInsightsFlow',
    inputSchema: EcologicalInsightsInputSchema,
    outputSchema: EcologicalInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
