'use server';
/**
 * @fileOverview This file implements the AI Battle Scout flow, which recommends gaming squads and tournaments
 * based on a gamer's preferred game genres and skill level.
 *
 * - aiBattleScout - A function that handles the squad and tournament recommendation process.
 * - AiBattleScoutInput - The input type for the aiBattleScout function.
 * - AiBattleScoutOutput - The return type for the aiBattleScout function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const AiBattleScoutInputSchema = z.object({
  gameGenres: z.array(z.string()).describe('A list of preferred game genres (e.g., "FPS", "MOBA", "RPG", "Battle Royale").'),
  skillLevel: z.enum(['Beginner', 'Intermediate', 'Advanced', 'Pro']).describe('The competitive skill level of the gamer.'),
});
export type AiBattleScoutInput = z.infer<typeof AiBattleScoutInputSchema>;

// Output Schemas
const RecommendedSquadSchema = z.object({
  name: z.string().describe('The name of the recommended squad.'),
  game: z.string().describe('The primary game the squad plays.'),
  description: z.string().describe('A brief description of the squad and its playstyle.'),
  requiredSkillLevel: z.enum(['Beginner', 'Intermediate', 'Advanced', 'Pro']).describe('The required skill level to join this squad.'),
});

const RecommendedTournamentSchema = z.object({
  name: z.string().describe('The name of the recommended tournament.'),
  game: z.string().describe('The game played in the tournament.'),
  date: z.string().describe('The date of the tournament in YYYY-MM-DD format (e.g., "2024-12-25").'),
  prizePool: z.string().describe('The prize pool for the tournament (e.g., "$1000", "₹50,000").'),
  minSkillLevel: z.enum(['Beginner', 'Intermediate', 'Advanced', 'Pro']).describe('The minimum skill level recommended for this tournament.'),
});

const AiBattleScoutOutputSchema = z.object({
  recommendedSquads: z.array(RecommendedSquadSchema).describe('A list of recommended squads to join.'),
  recommendedTournaments: z.array(RecommendedTournamentSchema).describe('A list of recommended upcoming tournaments.'),
});
export type AiBattleScoutOutput = z.infer<typeof AiBattleScoutOutputSchema>;

const prompt = ai.definePrompt({
  name: 'aiBattleScoutPrompt',
  input: { schema: AiBattleScoutInputSchema },
  output: { schema: AiBattleScoutOutputSchema },
  prompt: `You are an AI Battle Scout for YOLO Esports Café, a premium gaming destination. Your task is to recommend suitable gaming squads and upcoming tournament brackets for a competitive gamer based on their preferred game genres and skill level.

The gamer's profile is as follows:
Preferred Game Genres: 
{{#each gameGenres}}
- {{{this}}}
{{/each}}
Skill Level: {{{skillLevel}}}

Please provide at least 2 recommendations for squads and at least 2 recommendations for tournaments. Ensure that the recommendations are relevant to the provided genres and skill level. When recommending tournaments, assume realistic prize pools and dates in the near future.`,
});

const aiBattleScoutFlow = ai.defineFlow(
  {
    name: 'aiBattleScoutFlow',
    inputSchema: AiBattleScoutInputSchema,
    outputSchema: AiBattleScoutOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Neural engine failed to generate scouting results. Please try different genres.');
    }
    return output;
  }
);

export async function aiBattleScout(input: AiBattleScoutInput): Promise<AiBattleScoutOutput> {
  return aiBattleScoutFlow(input);
}
