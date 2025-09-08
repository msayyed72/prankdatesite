import type { Express } from "express";
import { createServer, type Server } from "http";
import { quizResponseSchema, type QuizResponse, type RoastResponse } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.post("/api/generate-roast", async (req, res) => {
    try {
      const validatedData = quizResponseSchema.parse(req.body);
      const roast = generateRoast(validatedData);
      const scores = generateRandomScores();
      
      const response: RoastResponse = {
        roast,
        scores
      };
      
      res.json(response);
    } catch (error) {
      res.status(400).json({ message: "Invalid quiz data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function generateRoast(answers: QuizResponse): string {
  const { relationship_status, gender, age } = answers;
  
  const roasts = {
    single: {
      default: "Ha bete, padhai hi nahi rahi aur ladki ghumayega? Agar kitab pe focus karta toh aaj overthinking na karta.",
      male_young: "Beta, abhi tiffin khud pack karna seekh le, GF baad me sochna.",
      female_young: "Madam, abhi assignments complete karo… pyaar Instagram reels se bhi mil jaayega.",
      older: "Uncle ji, abhi bhi single? Zindagi = Swiggy + Pornhub + overthinking."
    },
    relationship: {
      default: "Kyu bhai, wo dene se mana kar di kya?",
      male_young: "Bhai, DP 10 baar change hoti hai, par romance ka server kabhi online nahi.",
      female_young: "Sis, tumhari story highlights relationship se zyada secure hain.",
      older: "Bhai, tum relationship me ho ya sirf EMI ke neeche daba hua?"
    },
    married: {
      default: "Ek ko toh sambhal nahi pa raha aur ab dusri chahiye? Kitna bada rand hai bhai tu.",
      male_young: "Laundry khud karni nahi aati aur shaadi bhi kar li 😂.",
      female_young: "Madam, Google pe 'how to cook aloo' search kar rahi ho aur shaadi kar li?",
      older: "Shaadi ke baad soulmate nahi milta, bas sabzi aur stress milta hai."
    }
  };

  const statusKey = relationship_status === 'Single' ? 'single' : 
                   relationship_status === 'In a relationship' ? 'relationship' : 'married';
  
  const roastCategory = roasts[statusKey];
  
  const isYoung = age === 'Under 18' || age === '18-25';
  const isOld = age === '31-35' || age === '36+';
  
  if (isYoung && gender === 'Male') return roastCategory.male_young;
  if (isYoung && gender === 'Female') return roastCategory.female_young;
  if (isOld) return roastCategory.older;
  
  return roastCategory.default;
}

function generateRandomScores() {
  return {
    romance: Math.floor(Math.random() * 20) + 1, // 1-20%
    lifeSkills: Math.floor(Math.random() * 15) + 1, // 1-15%
    adulting: Math.floor(Math.random() * 10) + 1 // 1-10%
  };
}
