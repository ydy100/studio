'use server';

/**
 * @fileOverview A distraction blocking AI agent.
 *
 * - blockDistraction - A function that handles the distraction blocking process.
 * - BlockDistractionInput - The input type for the blockDistraction function.
 * - BlockDistractionOutput - The return type for the blockDistraction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BlockDistractionInputSchema = z.object({
  distractingApps: z
    .array(z.string())
    .describe('A list of distracting applications to block.'),
  distractingWebsites: z
    .array(z.string())
    .describe('A list of distracting websites to block.'),
  durationMinutes: z
    .number()
    .describe('The duration in minutes for which to block distractions.'),
});
export type BlockDistractionInput = z.infer<typeof BlockDistractionInputSchema>;

const BlockDistractionOutputSchema = z.object({
  success: z.boolean().describe('Whether the distraction blocking was successful.'),
  message: z.string().describe('A message indicating the status of the distraction blocking.'),
});
export type BlockDistractionOutput = z.infer<typeof BlockDistractionOutputSchema>;

export async function blockDistraction(input: BlockDistractionInput): Promise<BlockDistractionOutput> {
  return blockDistractionFlow(input);
}

const blockDistractionTool = ai.defineTool({
    name: 'blockDistractionTool',
    description: 'Blocks distracting websites and applications for a specified duration.',
    inputSchema: BlockDistractionInputSchema,
    outputSchema: BlockDistractionOutputSchema,
  },
  async (input) => {
    // Placeholder implementation for blocking distractions.
    // In a real application, this would involve system-level calls to block applications and websites.
    // This implementation always returns success: true and a placeholder message.
    console.log(`Blocking apps: ${input.distractingApps.join(', ')} and websites: ${input.distractingWebsites.join(', ')} for ${input.durationMinutes} minutes.`);
    
    // Simulate blocking by waiting for the specified duration
    await new Promise(resolve => setTimeout(resolve, input.durationMinutes * 60 * 1000));

    return {
      success: true,
      message: `Successfully blocked distracting apps and websites for ${input.durationMinutes} minutes.`, // This needs real implementation
    };
  }
);

const prompt = ai.definePrompt({
  name: 'blockDistractionPrompt',
  tools: [blockDistractionTool],
  input: {schema: BlockDistractionInputSchema},
  output: {schema: BlockDistractionOutputSchema},
  prompt: `You are a focus assistant. The user wants to block distracting websites and applications to improve their concentration during work intervals.

  The user provides a list of distracting apps and websites, along with a duration in minutes. Use the blockDistractionTool to block these distractions for the specified time.
  Apps to Block: {{{distractingApps}}}
  Websites to Block: {{{distractingWebsites}}}
  Duration (minutes): {{{durationMinutes}}}
  
  Respond to the user with a confirmation message indicating whether the distraction blocking was successful and for how long.`, // Consider updating the prompt for better instructions to the LLM.
});

const blockDistractionFlow = ai.defineFlow(
  {
    name: 'blockDistractionFlow',
    inputSchema: BlockDistractionInputSchema,
    outputSchema: BlockDistractionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
