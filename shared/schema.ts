import { z } from "zod";

export const quizResponseSchema = z.object({
  gender: z.enum(['Male', 'Female', 'Other']),
  age: z.enum(['Under 18', '18-25', '26-30', '31-35', '36+']),
  first_date: z.enum(['Coffee & Deep Conversation', 'Movie & Dinner', 'Adventure Activity', 'Home Cooking Together', 'Just Netflix & Chill']),
  love_language: z.enum(['Words of Affirmation', 'Acts of Service', 'Receiving Gifts', 'Quality Time', 'Physical Touch']),
  deal_breaker: z.enum(['Bad Hygiene', 'Constant Phone Usage', 'Rude to Service Staff', 'No Sense of Humor', 'Different Life Goals']),
  relationship_status: z.enum(['Single', 'In a relationship', 'Married'])
});

export const roastResponseSchema = z.object({
  roast: z.string(),
  scores: z.object({
    romance: z.number(),
    lifeSkills: z.number(),
    adulting: z.number()
  })
});

export type QuizResponse = z.infer<typeof quizResponseSchema>;
export type RoastResponse = z.infer<typeof roastResponseSchema>;
