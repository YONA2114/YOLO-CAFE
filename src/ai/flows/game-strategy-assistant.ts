'use server';
/**
 * @fileOverview A game strategy assistant AI agent.
 *
 * - gameStrategyAssistant - A function that provides strategic tips or game-specific advice.
 * - GameStrategyAssistantInput - The input type for the gameStrategyAssistant function.
 * - GameStrategyAssistantOutput - The return type for the gameStrategyAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GameStrategyAssistantInputSchema = z.object({
  gameName: z
    .string()
    .describe('The name of the game the player needs advice for (e.g., Valorant, CS2, Fortnite).'),
  playerQuestion: z.string().describe('The player\'s specific question or request for strategic advice.'),
});
export type GameStrategyAssistantInput = z.infer<typeof GameStrategyAssistantInputSchema>;

const GameStrategyAssistantOutputSchema = z.object({
  strategyAdvice: z.string().describe('Detailed strategic advice or an answer to the player\'s question.'),
  relatedTips: z.array(z.string()).describe('A list of additional, related tips to improve gameplay.'),
});
export type GameStrategyAssistantOutput = z.infer<typeof GameStrategyAssistantOutputSchema>;

export async function gameStrategyAssistant(
  input: GameStrategyAssistantInput
): Promise<GameStrategyAssistantOutput> {
  return gameStrategyAssistantFlow(input);
}

const gameStrategyAssistantPrompt = ai.definePrompt({
  name: 'gameStrategyAssistantPrompt',
  input: {schema: GameStrategyAssistantInputSchema},
  output: {schema: GameStrategyAssistantOutputSchema},
  prompt: `You are an expert esports strategist and coach, specifically for games like Valorant, CS2, BGMI, Fortnite, GTA V, EA FC, Call of Duty, and Minecraft.
Your goal is to provide concise, helpful, and actionable strategic advice to gamers based on their questions.

Game: {{{gameName}}}
Player's Question: {{{playerQuestion}}}

Provide the best strategic advice and also include 2-3 related tips.
`,
});

const gameStrategyAssistantFlow = ai.defineFlow(
  {
    name: 'gameStrategyAssistantFlow',
    inputSchema: GameStrategyAssistantInputSchema,
    outputSchema: GameStrategyAssistantOutputSchema,
  },
  async input => {
    const {output} = await gameStrategyAssistantPrompt(input);
    return output!;
  }
);
