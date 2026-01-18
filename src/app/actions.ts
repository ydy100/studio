'use server';

import { z } from 'zod';
import { blockDistraction } from '@/ai/flows/distraction-blocking';

const BlockSchema = z.object({
  distractingApps: z.array(z.string()),
  distractingWebsites: z.array(z.string()),
  durationMinutes: z.number().min(1),
});

export async function blockDistractionsAction(formData: FormData) {
  const distractingAppsRaw = formData.get('distractingApps') as string;
  const distractingWebsitesRaw = formData.get('distractingWebsites') as string;
  const durationMinutes = Number(formData.get('durationMinutes'));
  
  const distractingApps = distractingAppsRaw.split(',').map(s => s.trim()).filter(Boolean);
  const distractingWebsites = distractingWebsitesRaw.split(',').map(s => s.trim()).filter(Boolean);

  const validation = BlockSchema.safeParse({
    distractingApps,
    distractingWebsites,
    durationMinutes
  });

  if (!validation.success) {
    console.error('Validation failed:', validation.error.errors);
    return { success: false, message: '잘못된 입력입니다. 항목을 확인해주세요.' };
  }

  try {
    // Note: The AI flow simulates a delay. This will block the server action for the specified duration.
    // In a real-world scenario, you might offload this to a background job.
    const result = await blockDistraction(validation.data);
    return { success: result.success, message: result.message };
  } catch (error) {
    console.error('Error in blockDistraction flow:', error);
    return { success: false, message: '방해 요소를 차단하는 동안 오류가 발생했습니다.' };
  }
}
