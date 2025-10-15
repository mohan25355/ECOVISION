'use server';
/**
 * @fileOverview An AI agent that identifies plant species from a leaf image.
 *
 * - identifyLeafFromImage - A function that handles the plant identification process.
 * - IdentifyLeafFromImageInput - The input type for the identifyLeafFromImage function.
 * - IdentifyLeafFromImageOutput - The return type for the identifyLeafFromImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyLeafFromImageInputSchema = z.object({
  leafPhotoDataUri: z
    .string()
    .describe(
      "A photo of a leaf, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type IdentifyLeafFromImageInput = z.infer<typeof IdentifyLeafFromImageInputSchema>;

const IdentifyLeafFromImageOutputSchema = z.object({
  plantIdentification: z.object({
    species: z.string().describe('The identified plant species.'),
    confidence: z.number().describe('The confidence level of the identification (0-1).'),
    commonName: z.string().describe('The common name of the identified plant.'),
    scientificName: z.string().describe('The scientific name of the identified plant.'),
    description: z.string().describe('A short description of the identified plant.'),
  }),
});
export type IdentifyLeafFromImageOutput = z.infer<typeof IdentifyLeafFromImageOutputSchema>;

export async function identifyLeafFromImage(input: IdentifyLeafFromImageInput): Promise<IdentifyLeafFromImageOutput> {
  return identifyLeafFromImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyLeafFromImagePrompt',
  input: {schema: IdentifyLeafFromImageInputSchema},
  output: {schema: IdentifyLeafFromImageOutputSchema},
  prompt: `You are an expert botanist specializing in identifying plant species from leaf images.

You will analyze the leaf image and identify the plant species, including its common name, scientific name, and a short description.

Analyze the following leaf image:

{{media url=leafPhotoDataUri}}`,
});

const identifyLeafFromImageFlow = ai.defineFlow(
  {
    name: 'identifyLeafFromImageFlow',
    inputSchema: IdentifyLeafFromImageInputSchema,
    outputSchema: IdentifyLeafFromImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
