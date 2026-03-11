'use server';
/**
 * @fileOverview This file provides a Genkit flow for generating personalized skill and skill swap partner recommendations.
 *
 * - getRecommendations - A function that fetches personalized recommendations for skills and swap partners.
 * - RecommendationInput - The input type for the getRecommendations function.
 * - RecommendationOutput - The return type for the getRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendationInputSchema = z.object({
  skillsTheyKnow: z
    .array(z.string())
    .describe('A list of skills the user currently possesses.'),
  skillsTheyWantToLearn: z
    .array(z.string())
    .describe('A list of skills the user is interested in learning.'),
  role: z
    .enum(['Learner', 'Teacher', 'Skill Swapper'])
    .describe('The user\'s primary role on the platform.'),
});
export type RecommendationInput = z.infer<typeof RecommendationInputSchema>;

const RecommendationOutputSchema = z.object({
  skillsToLearn: z
    .array(z.string())
    .describe('A list of recommended skills for the user to learn.'),
  skillSwapPartners: z
    .array(
      z.object({
        name: z.string().describe('The name of the potential swap partner.'),
        skillTheyTeach: z
          .string()
          .describe('The skill the swap partner is offering to teach.'),
        skillTheyWantToLearn: z
          .string()
          .describe('The skill the swap partner is looking to learn.'),
      })
    )
    .describe('A list of recommended skill swap partners.'),
});
export type RecommendationOutput = z.infer<typeof RecommendationOutputSchema>;

export async function getRecommendations(
  input: RecommendationInput
): Promise<RecommendationOutput> {
  return recommendationFlow(input);
}

const recommendationPrompt = ai.definePrompt({
  name: 'recommendationPrompt',
  input: {schema: RecommendationInputSchema},
  output: {schema: RecommendationOutputSchema},
  prompt: `You are an intelligent recommendation engine for SkillSwap, a peer-to-peer learning platform.
Your task is to provide personalized recommendations for skills to learn and potential skill swap partners based on the user's profile.

User Profile:
- Skills they know: {{{skillsTheyKnow}}}
- Skills they want to learn: {{{skillsTheyWantToLearn}}}
- Role: {{{role}}}

Based on this information, provide a list of 3-5 relevant skills the user might be interested in learning, considering their existing knowledge and learning goals.
Also, suggest 2-3 fictional but plausible skill swap partners who would be a good match for this user, considering their skills and desired learning.

Ensure the output strictly adheres to the provided JSON schema.`,
});

const recommendationFlow = ai.defineFlow(
  {
    name: 'recommendationFlow',
    inputSchema: RecommendationInputSchema,
    outputSchema: RecommendationOutputSchema,
  },
  async input => {
    const {output} = await recommendationPrompt(input);
    return output!;
  }
);
