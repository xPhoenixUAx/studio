'use server';

/**
 * @fileOverview AI-powered pest identifier using image analysis.
 *
 * - identifyPest - A function that identifies a pest from an image and provides information.
 * - IdentifyPestInput - The input type for the identifyPest function.
 * - IdentifyPestOutput - The return type for the identifyPest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyPestInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a pest, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type IdentifyPestInput = z.infer<typeof IdentifyPestInputSchema>;

const IdentifyPestOutputSchema = z.object({
  pestIdentification: z.object({
    isPest: z.boolean().describe('Whether or not the input is a pest.'),
    commonName: z.string().describe('The common name of the identified pest.'),
    likelyPest: z.string().describe('The most likely pest identified in the image.'),
    pestClass: z.string().describe('The pestClass of the identified pest.'),
    latinName: z.string().describe('The Latin name of the identified pest.'),
  }),
  pestDetails: z.object({
    signs: z.string().describe('Signs of the pest presence.'),
    risks: z.string().describe('Risks associated with the pest.'),
    treatmentApproach: z.string().describe('Recommended treatment approach for the pest.'),
  }),
});
export type IdentifyPestOutput = z.infer<typeof IdentifyPestOutputSchema>;

export async function identifyPest(input: IdentifyPestInput): Promise<IdentifyPestOutput> {
  return identifyPestFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyPestPrompt',
  input: {schema: IdentifyPestInputSchema},
  output: {schema: IdentifyPestOutputSchema},
  prompt: `You are an expert in pest identification and control.

You will use this information to identify the pest in the photo and provide details about it, including signs of its presence, risks associated with it, and recommended treatment approaches. You will then populate all the fields of the output schema.

Analyze the following photo to identify the pest:

Photo: {{media url=photoDataUri}}
`,
});

const identifyPestFlow = ai.defineFlow(
  {
    name: 'identifyPestFlow',
    inputSchema: IdentifyPestInputSchema,
    outputSchema: IdentifyPestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
