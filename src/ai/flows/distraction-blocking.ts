'use server';

/**
 * @fileOverview 방해 요소 차단 AI 에이전트.
 *
 * - blockDistraction - 방해 요소 차단 프로세스를 처리하는 함수.
 * - BlockDistractionInput - blockDistraction 함수의 입력 유형.
 * - BlockDistractionOutput - blockDistraction 함수의 반환 유형.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BlockDistractionInputSchema = z.object({
  distractingApps: z
    .array(z.string())
    .describe('차단할 방해되는 애플리케이션 목록입니다.'),
  distractingWebsites: z
    .array(z.string())
    .describe('차단할 방해되는 웹사이트 목록입니다.'),
  durationMinutes: z
    .number()
    .describe('방해 요소를 차단할 시간(분)입니다.'),
});
export type BlockDistractionInput = z.infer<typeof BlockDistractionInputSchema>;

const BlockDistractionOutputSchema = z.object({
  success: z.boolean().describe('방해 요소 차단 성공 여부입니다.'),
  message: z.string().describe('방해 요소 차단 상태를 나타내는 메시지입니다.'),
});
export type BlockDistractionOutput = z.infer<typeof BlockDistractionOutputSchema>;

export async function blockDistraction(input: BlockDistractionInput): Promise<BlockDistractionOutput> {
  return blockDistractionFlow(input);
}

const blockDistractionTool = ai.defineTool({
    name: 'blockDistractionTool',
    description: '지정된 시간 동안 방해되는 웹사이트와 애플리케이션을 차단합니다.',
    inputSchema: BlockDistractionInputSchema,
    outputSchema: BlockDistractionOutputSchema,
  },
  async (input) => {
    // Placeholder implementation for blocking distractions.
    // In a real application, this would involve system-level calls to block applications and websites.
    // This implementation always returns success: true and a placeholder message.
    console.log(`앱 차단 중: ${input.distractingApps.join(', ')} 및 웹사이트 차단 중: ${input.distractingWebsites.join(', ')} (${input.durationMinutes}분 동안)`);
    
    // Simulate blocking by waiting for the specified duration
    await new Promise(resolve => setTimeout(resolve, input.durationMinutes * 60 * 1000));

    return {
      success: true,
      message: `${input.durationMinutes}분 동안 방해되는 앱과 웹사이트를 성공적으로 차단했습니다.`, // This needs real implementation
    };
  }
);

const prompt = ai.definePrompt({
  name: 'blockDistractionPrompt',
  tools: [blockDistractionTool],
  input: {schema: BlockDistractionInputSchema},
  output: {schema: BlockDistractionOutputSchema},
  prompt: `당신은 집중력 조수입니다. 사용자는 작업 간격 동안 집중력을 높이기 위해 방해되는 웹사이트와 응용 프로그램을 차단하기를 원합니다.

  사용자는 방해되는 앱과 웹사이트 목록을 분 단위의 시간과 함께 제공합니다. blockDistractionTool을 사용하여 지정된 시간 동안 이러한 방해 요소를 차단하세요.
  차단할 앱: {{{distractingApps}}}
  차단할 웹사이트: {{{distractingWebsites}}}
  시간(분): {{{durationMinutes}}}
  
  방해 요소 차단이 성공했는지 여부와 기간을 나타내는 확인 메시지로 사용자에게 응답하세요.`, // Consider updating the prompt for better instructions to the LLM.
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
