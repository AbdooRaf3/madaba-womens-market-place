
'use server';

import { generateProductDescription, GenerateProductDescriptionInput } from '@/ai/flows/ai-product-description-generator';
import { z } from 'zod';

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phone: z.string().optional(),
});

export async function generateDescriptionAction(input: GenerateProductDescriptionInput) {
  try {
    const output = await generateProductDescription(input);
    return { description: output.description, error: null };
  } catch (error) {
    console.error(error);
    return { description: '', error: 'Failed to generate description.' };
  }
}

export async function updateCustomerProfile(formData: FormData) {
    const data = Object.fromEntries(formData);
    const parsed = profileSchema.safeParse(data);

    if (!parsed.success) {
        return { success: false, message: 'Invalid data.' };
    }
    
    // In a real app, you would save this to Firestore
    console.log('Updating profile with:', parsed.data);

    await new Promise(resolve => setTimeout(resolve, 1000));

    return { success: true, message: 'Profile updated successfully!' };
}
