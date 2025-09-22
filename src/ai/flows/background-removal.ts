'use server';
/**
 * @fileOverview A flow for removing the background from an image.
 *
 * - backgroundRemoval - A function that handles the background removal process.
 * - BackgroundRemovalInput - The input type for the backgroundRemoval function.
 * - BackgroundRemovalOutput - The return type for the backgroundRemoval function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BackgroundRemovalInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of an object with a background, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type BackgroundRemovalInput = z.infer<typeof BackgroundRemovalInputSchema>;

const BackgroundRemovalOutputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "The generated image with the background removed, as a data URI."
    ),
});
export type BackgroundRemovalOutput = z.infer<typeof BackgroundRemovalOutputSchema>;

export async function backgroundRemoval(input: BackgroundRemovalInput): Promise<BackgroundRemovalOutput> {
  return backgroundRemovalFlow(input);
}

const backgroundRemovalFlow = ai.defineFlow(
  {
    name: 'backgroundRemovalFlow',
    inputSchema: BackgroundRemovalInputSchema,
    outputSchema: BackgroundRemovalOutputSchema,
  },
  async (input) => {
    const {media} = await ai.generate({
        model: 'googleai/gemini-2.5-flash-image-preview',
        prompt: [
          {media: {url: input.photoDataUri}},
          {text: 'Please remove the background from this image. The output should be a PNG with a transparent background.'},
        ],
        config: {
          responseModalities: ['TEXT', 'IMAGE'],
        },
      });

      if (!media.url) {
        throw new Error('Image generation failed');
      }

    return { photoDataUri: media.url };
  }
);
