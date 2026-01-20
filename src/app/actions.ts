'use server';

import { generateFaq, GenerateFaqInput, GenerateFaqOutput } from '@/ai/flows/faq-generation';

export async function generateFaqAction(input: GenerateFaqInput): Promise<GenerateFaqOutput> {
  try {
    const output = await generateFaq(input);
    return output;
  } catch (error) {
    console.error('Error generating FAQ:', error);
    // In a real app, you might want to return a structured error response
    // For now, re-throwing is okay for the client to catch.
    throw new Error('Failed to generate FAQ content.');
  }
}
