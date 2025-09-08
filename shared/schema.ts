import { z } from "zod";

export const quizResponseSchema = z.object({
  // Personal Information
  full_name: z.string().min(1, "Name is required"),
  age: z.number().min(13).max(99),
  gender: z.enum(['Male', 'Female', 'Other']),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  relationship_status: z.enum(['Single', 'In a relationship', 'Married']),
  
  // Quiz Questions
  first_date: z.enum(['Coffee & Deep Conversation', 'Movie & Dinner', 'Adventure Activity', 'Home Cooking Together', 'Just Netflix & Chill']),
  love_language: z.enum(['Words of Affirmation', 'Acts of Service', 'Receiving Gifts', 'Quality Time', 'Physical Touch']),
  deal_breaker: z.enum(['Bad Hygiene', 'Constant Phone Usage', 'Rude to Service Staff', 'No Sense of Humor', 'Different Life Goals']),
  
  // Timestamp
  timestamp: z.string().optional()
});

export const roastResponseSchema = z.object({
  personalRoasts: z.object({
    name: z.string(),
    location: z.string(),
    age: z.string(),
    status: z.string()
  }),
  answerRoasts: z.object({
    first_date: z.string(),
    love_language: z.string(),
    deal_breaker: z.string()
  }),
  finalRoast: z.string(),
  scores: z.object({
    romance: z.number(),
    lifeSkills: z.number(),
    adulting: z.number()
  })
});

export type QuizResponse = z.infer<typeof quizResponseSchema>;
export type RoastResponse = z.infer<typeof roastResponseSchema>;

// User schema for storage
export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
});

export const insertUserSchema = userSchema.omit({ id: true });

export type User = z.infer<typeof userSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;

// Quiz Submission storage schema  
export const quizSubmissionSchema = z.object({
  id: z.string(),
  quizResponse: quizResponseSchema,
  roastResponse: roastResponseSchema,
  submittedAt: z.string(),
});

export const insertQuizSubmissionSchema = quizSubmissionSchema.omit({ id: true });

export type QuizSubmission = z.infer<typeof quizSubmissionSchema>;
export type InsertQuizSubmission = z.infer<typeof insertQuizSubmissionSchema>;
