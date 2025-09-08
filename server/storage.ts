import { type User, type InsertUser, type QuizSubmission, type InsertQuizSubmission } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Quiz submissions
  createQuizSubmission(submission: InsertQuizSubmission): Promise<QuizSubmission>;
  getQuizSubmissions(): Promise<QuizSubmission[]>;
  getQuizSubmissionById(id: string): Promise<QuizSubmission | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private quizSubmissions: Map<string, QuizSubmission>;

  constructor() {
    this.users = new Map();
    this.quizSubmissions = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createQuizSubmission(insertSubmission: InsertQuizSubmission): Promise<QuizSubmission> {
    const id = randomUUID();
    const submission: QuizSubmission = { ...insertSubmission, id };
    this.quizSubmissions.set(id, submission);
    return submission;
  }

  async getQuizSubmissions(): Promise<QuizSubmission[]> {
    return Array.from(this.quizSubmissions.values());
  }

  async getQuizSubmissionById(id: string): Promise<QuizSubmission | undefined> {
    return this.quizSubmissions.get(id);
  }
}

export const storage = new MemStorage();
