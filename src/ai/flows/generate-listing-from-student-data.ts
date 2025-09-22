'use server';
/**
 * @fileOverview This file defines a Genkit flow to automatically generate a listing with prefilled details and a suggested price based on common items and a student's profile.
 *
 * - generateListingFromStudentData - A function that initiates the listing generation process.
 * - GenerateListingFromStudentDataInput - The input type for the generateListingFromStudentData function.
 * - GenerateListingFromStudentDataOutput - The return type for the generateListingFromStudentData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateListingFromStudentDataInputSchema = z.object({
  studentId: z.string().describe('The unique identifier for the student.'),
  courseList: z.array(z.string()).describe('A list of courses the student is taking.'),
  commonItems: z.array(z.string()).describe('A list of common items students may want to sell.'),
});
export type GenerateListingFromStudentDataInput = z.infer<typeof GenerateListingFromStudentDataInputSchema>;

const GenerateListingFromStudentDataOutputSchema = z.object({
  itemDescription: z.string().describe('A detailed description of the item for sale.'),
  suggestedPrice: z.number().describe('The suggested price for the item.'),
  itemCategory: z.string().describe('The category of the item.'),
});
export type GenerateListingFromStudentDataOutput = z.infer<typeof GenerateListingFromStudentDataOutputSchema>;

export async function generateListingFromStudentData(input: GenerateListingFromStudentDataInput): Promise<GenerateListingFromStudentDataOutput> {
  return generateListingFromStudentDataFlow(input);
}

const generateListingPrompt = ai.definePrompt({
  name: 'generateListingPrompt',
  input: {schema: GenerateListingFromStudentDataInputSchema},
  output: {schema: GenerateListingFromStudentDataOutputSchema},
  prompt: `You are an expert at generating listings for a student marketplace.

Given the following information about a student, generate a listing for them.

Student ID: {{{studentId}}}
Courses: {{#each courseList}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Common Items: {{#each commonItems}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Create an item description, suggest a price, and select the item category. Ensure the description is compelling and accurate.

Output:
Item Description:
Suggested Price:
Item Category: `,
});

const generateListingFromStudentDataFlow = ai.defineFlow(
  {
    name: 'generateListingFromStudentDataFlow',
    inputSchema: GenerateListingFromStudentDataInputSchema,
    outputSchema: GenerateListingFromStudentDataOutputSchema,
  },
  async input => {
    const {output} = await generateListingPrompt(input);
    return output!;
  }
);
