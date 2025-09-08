import type { Express } from "express";
import { createServer, type Server } from "http";
import { quizResponseSchema, type QuizResponse, type RoastResponse } from "@shared/schema";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.post("/api/generate-roast", async (req, res) => {
    try {
      // Add timestamp if not provided
      const dataWithTimestamp = {
        ...req.body,
        timestamp: req.body.timestamp || new Date().toISOString()
      };
      
      const validatedData = quizResponseSchema.parse(dataWithTimestamp);
      const roastData = generateComprehensiveRoast(validatedData);
      const scores = generateRandomScores();
      
      const response: RoastResponse = {
        ...roastData,
        scores
      };
      
      // Save to storage
      await storage.createQuizSubmission({
        quizResponse: validatedData,
        roastResponse: response,
        submittedAt: new Date().toISOString()
      });
      
      res.json(response);
    } catch (error) {
      console.error('Error generating roast:', error);
      res.status(400).json({ message: "Invalid quiz data" });
    }
  });

  // Admin endpoint to view all submissions
  app.get("/api/admin/submissions", async (req, res) => {
    try {
      const submissions = await storage.getQuizSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error('Error fetching submissions:', error);
      res.status(500).json({ message: "Error fetching submissions" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function generateComprehensiveRoast(answers: QuizResponse) {
  const { full_name, city, state, age, gender, relationship_status, first_date, love_language, deal_breaker } = answers;
  
  // Personal Information Roasts
  const personalRoasts = {
    name: generateNameRoast(full_name),
    location: generateLocationRoast(city, state),
    age: generateAgeRoast(age, gender),
    status: generateStatusRoast(relationship_status, age, gender)
  };
  
  // Quiz Answer Roasts
  const answerRoasts = {
    first_date: generateFirstDateRoast(first_date),
    love_language: generateLoveLanguageRoast(love_language),
    deal_breaker: generateDealBreakerRoast(deal_breaker)
  };
  
  // Final comprehensive roast
  const finalRoast = generateFinalRoast(relationship_status, age, gender);
  
  return {
    personalRoasts,
    answerRoasts,
    finalRoast
  };
}

function generateNameRoast(name: string): string {
  const nameRoasts: Record<string, string> = {
    "rahul": "Rahul naam rakh ke aaya aur soch raha hai ladkiyan line lagayengi? Bhai yeh 2002 ka Bollywood nahi hai.",
    "priya": "Priya naam hai lekin personality bilkul basic hai. Netflix pe 'Priya's Choice' show nahi chalega beta.",
    "amit": "Amit bhai, tumhara naam to office colleague jaisa hai. Dating profile pe bhi 'corporate slave' likh dena chahiye.",
    "neha": "Neha ji, Instagram pe 'living my best life' likhti ho lekin reality me anxiety hi best friend hai.",
    "raj": "Raj bhai, Bollywood me to king bante the, tumhari life me sirf rejection milti hai.",
    "anjali": "Anjali madam, K3G dekh ke socha tha life romantic hogi? Reality check lo - tumhari life comedy hai.",
    "vikash": "Vikash bhai, development to code ki kar lete ho, personality ki development kab karoge?",
    "pooja": "Pooja naam hai lekin puja-path se zyada Zomato pe time lagta hai tumhara.",
    "deepak": "Deepak naam hai lekin tumhari dating life bilkul andhera hai bhai.",
    "kavya": "Kavya madam, poetry likhne wala naam hai lekin tumhari love story sirf drafts me reh gayi."
  };
  
  const lowerName = name.toLowerCase().trim();
  const foundRoast = nameRoasts[lowerName];
  
  if (foundRoast) return foundRoast;
  
  // Generic name roasts
  const genericRoasts = [
    `${name} naam rakh ke lag raha hai parents ne career ki planning nahi ki thi, bas naam fancy rakha diya.`,
    `${name} bhai/behan, naam to theek hai lekin personality upgrade ki zarurat hai.`,
    `${name} ji, naam sunke lagta hai successful honge, lekin bio dekh ke reality samajh aa jaati hai.`,
    `${name} naam hai lekin dating game bilkul lame hai.`
  ];
  
  return genericRoasts[Math.floor(Math.random() * genericRoasts.length)];
}

function generateLocationRoast(city: string, state: string): string {
  const locationRoasts: Record<string, string> = {
    "lucknow": "Lucknow se ho? Bhai tumhaari tehzeeb to mast hai, par tumhari dating life bilkul zero hai.",
    "delhi": "Delhi se ho aur attitude bhi Delhi jaisa hai - pollution ki tarah toxic.",
    "mumbai": "Mumbai me rehte ho lekin dreams local train ki tarah delayed hain.",
    "bangalore": "Bangalore me IT job, lekin love life me bug fix nahi ho raha.",
    "pune": "Pune me ho aur soch rahe ho sophisticated, lekin reality me sirf traffic jam jaisi life hai.",
    "hyderabad": "Hyderabad se biryani to acchi milti hai, tumse partner nahi milta.",
    "chennai": "Chennai me filter coffee peete ho, dating life ko bhi filter karo pehle.",
    "kolkata": "Kolkata se intellectual pose marte ho, lekin emotional intelligence zero hai.",
    "jaipur": "Jaipur se royal feel karte ho, lekin dating me peasant level skills hain.",
    "ahmedabad": "Ahmedabad me business accha chalta hai, lekin tumhara love business band hai."
  };
  
  const lowerCity = city.toLowerCase().trim();
  const foundRoast = locationRoasts[lowerCity];
  
  if (foundRoast) return foundRoast;
  
  // Generic location roasts
  return `${city}, ${state} se ho aur soch rahe ho ki location change karne se luck change ho jayega? Bhai problem location me nahi, tumhare approach me hai.`;
}

function generateAgeRoast(age: number, gender: string): string {
  if (age < 18) {
    return gender === 'Male' 
      ? "Beta abhi 12th pass kar le, ladki baad me sochna."
      : "Madam, pehle board exams clear karo, pyaar Instagram pe hi dekh lena.";
  }
  
  if (age >= 18 && age <= 22) {
    return gender === 'Male'
      ? "College me ho aur lagta hai sirf attendance me present ho, life me absent ho."
      : "College girl ho lekin maturity level school ki hai abhi bhi.";
  }
  
  if (age >= 23 && age <= 27) {
    return gender === 'Male'
      ? "Fresher ho ya experienced, dating me to tum bilkul amateur ho."
      : "Office jane lagi ho lekin personal life office ke files ki tarah messy hai.";
  }
  
  if (age >= 28 && age <= 32) {
    return gender === 'Male'
      ? "Almost 30 and still figuring out dating? Bhai ye algorithms nahi hai jo debug kar doge."
      : "Late 20s me ho aur family pressure + self pressure = mental pressure.";
  }
  
  if (age >= 33) {
    return gender === 'Male'
      ? "Uncle ji, Tinder pe 'young at heart' likhte ho lekin reality me bas heart patient ho."
      : "Aunty ji, 'age is just a number' kehti ho lekin standards bhi number me count karo.";
  }
  
  return "Age to bataya nahi theek se, confusion me hi jeena hai kya?";
}

function generateStatusRoast(status: string, age: number, gender: string): string {
  const isYoung = age <= 25;
  const isOld = age >= 30;
  
  if (status === 'Single') {
    if (isYoung && gender === 'Male') {
      return "Beta, abhi tiffin khud pack karna seekh le, GF baad me sochna.";
    }
    if (isYoung && gender === 'Female') {
      return "Madam, abhi assignments complete karo… pyaar Instagram reels se bhi mil jaayega.";
    }
    if (isOld) {
      return "Uncle/Aunty ji, abhi bhi single? Zindagi = Swiggy + Netflix + overthinking.";
    }
    return "Ha bete, padhai hi nahi rahi aur ladki/ladka ghumayega? Agar skills pe focus karta toh aaj overthinking na karta.";
  }
  
  if (status === 'In a relationship') {
    if (isYoung && gender === 'Male') {
      return "Bhai, DP 10 baar change hoti hai, par romance ka server kabhi online nahi.";
    }
    if (isYoung && gender === 'Female') {
      return "Sis, tumhari story highlights relationship se zyada secure hain.";
    }
    if (isOld) {
      return "Bhai/Behan, tum relationship me ho ya sirf EMI ke neeche daba hua?";
    }
    return "Kyu bhai/behan, wo dene se mana kar di kya?";
  }
  
  if (status === 'Married') {
    if (isYoung && gender === 'Male') {
      return "Laundry khud karni nahi aati aur shaadi bhi kar li 😂.";
    }
    if (isYoung && gender === 'Female') {
      return "Madam, Google pe 'how to cook aloo' search kar rahi ho aur shaadi kar li?";
    }
    if (isOld) {
      return "Shaadi ke baad soulmate nahi milta, bas EMI aur stress milta hai.";
    }
    return "Ek ko toh sambhal nahi pa raha aur ab dusri/dusra chahiye? Kitna bada player hai bhai/behan tu.";
  }
  
  return "Status confusing hai, life bhi confusing hogi.";
}

function generateFirstDateRoast(firstDate: string): string {
  const roasts: Record<string, string> = {
    'Coffee & Deep Conversation': "Coffee & deep conversation? Bhai tumhe lagta hai 2 cup coffee me philosophy degree mil jayega?",
    'Movie & Dinner': "Movie & dinner? Bhai ye 90s ka formula hai, creativity me Einstein nahi ho tum.",
    'Adventure Activity': "Adventure activity? Bhai ghar se nikalna bhi tumhare liye adventure hai.",
    'Home Cooking Together': "Home cooking together? Maggi banane me bhi YouTube tutorial dekhte ho tum.",
    'Just Netflix & Chill': "Netflix & chill? Bhai seedha bol do ki effort nahi karna chahte."
  };
  
  return roasts[firstDate] || "Ideal date bhi decide nahi kar sakte, partner kaise decide karoge?";
}

function generateLoveLanguageRoast(loveLanguage: string): string {
  const roasts: Record<string, string> = {
    'Words of Affirmation': "Words of affirmation chahiye? Bhai WhatsApp me 'good morning' forward karne se relationship nahi banti.",
    'Acts of Service': "Acts of service? Bhai khud ke liye chai bana nahi sakte, partner ke liye kya karoge?",
    'Receiving Gifts': "Receiving gifts? Matlab free me sab chahiye, relationship me bhi FreeKaaMaal wali mentality.",
    'Quality Time': "Quality time? Bhai phone rakh ke 5 minute baat karna bhi challenge hai tumhare liye.",
    'Physical Touch': "Physical touch? Bhai pehle emotional connection banao, physical sirf Bollywood me chalti hai."
  };
  
  return roasts[loveLanguage] || "Love language samajh nahi aati, love kaise samjhega bhai?";
}

function generateDealBreakerRoast(dealBreaker: string): string {
  const roasts: Record<string, string> = {
    'Bad Hygiene': "Bad hygiene pasand nahi? Bhai mirror me dekh ke bola hai ya Google search kar ke?",
    'Constant Phone Usage': "Phone usage problem hai? Bhai tumne ye form bhi phone pe hi bhara hai.",
    'Rude to Service Staff': "Service staff se rude behavior pasand nahi? Bhai tumne kabhi waiter bana hai? Empathy sikhao pehle.",
    'No Sense of Humor': "Sense of humor nahi to problem? Bhai tumhara existence hi joke hai, irony dekho.",
    'Different Life Goals': "Different life goals problem hai? Bhai tumhare goals bhi clear nahi hain abhi tak."
  };
  
  return roasts[dealBreaker] || "Deal-breaker to pata hai, lekin khud kya deal offer kar rahe ho?";
}

function generateFinalRoast(status: string, age: number, gender: string): string {
  if (status === 'Single') {
    return "Overall assessment: Tumhara single hona natural selection ka result hai. Darwin proud hoga.";
  }
  
  if (status === 'In a relationship') {
    return "Overall assessment: Tumhara partner ya to blind hai, ya fir charity case samajh ke saath hai.";
  }
  
  if (status === 'Married') {
    return "Overall assessment: Shaadi kar li lekin compatibility quiz bhara rahe ho? Mid-life crisis ya second thoughts?";
  }
  
  return "Overall assessment: Confusion me jeena tumhara passion hai lagta hai.";
}

function generateRandomScores() {
  return {
    romance: Math.floor(Math.random() * 20) + 1, // 1-20%
    lifeSkills: Math.floor(Math.random() * 15) + 1, // 1-15%
    adulting: Math.floor(Math.random() * 10) + 1 // 1-10%
  };
}
