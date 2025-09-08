import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Brain, CheckCircle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { QuizResponse, RoastResponse } from "@shared/schema";

const loadingTexts = [
  "Analyzing your personality profile with advanced AI algorithms…",
  "Processing compatibility factors and behavioral patterns…",
  "Generating comprehensive compatibility assessment…"
];

const steps = [
  "Personality profile analysis completed",
  "Compatibility factors and patterns processed", 
  "Comprehensive assessment generated"
];

export default function LoadingPage() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [, setLocation] = useLocation();

  const generateRoastMutation = useMutation({
    mutationFn: async (answers: QuizResponse): Promise<RoastResponse> => {
      const response = await apiRequest('POST', '/api/generate-roast', answers);
      return response.json();
    },
    onSuccess: (data) => {
      sessionStorage.setItem('quizResults', JSON.stringify(data));
      setTimeout(() => setLocation("/results"), 1000);
    },
    onError: () => {
      setLocation("/");
    }
  });

  useEffect(() => {
    // Get answers from sessionStorage
    const answersStr = sessionStorage.getItem('quizAnswers');
    if (!answersStr) {
      setLocation("/");
      return;
    }

    const answers = JSON.parse(answersStr) as QuizResponse;

    // Start the loading sequence
    const textInterval = setInterval(() => {
      setCurrentTextIndex(prev => {
        if (prev < loadingTexts.length - 1) {
          // Mark step as completed after 500ms
          setTimeout(() => {
            setCompletedSteps(completed => [...completed, prev]);
          }, 500);
          return prev + 1;
        } else {
          clearInterval(textInterval);
          // Mark final step as completed and generate roast
          setTimeout(() => {
            setCompletedSteps(completed => [...completed, prev]);
            generateRoastMutation.mutate(answers);
          }, 500);
          return prev;
        }
      });
    }, 1500);

    return () => clearInterval(textInterval);
  }, [setLocation, generateRoastMutation]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 fade-in">
      <div className="max-w-2xl mx-auto text-center">
        <div className="quiz-card rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-pink-500 rounded-full shadow-lg mb-6">
              <Brain className="text-white h-8 w-8" />
            </div>
            <h2 className="text-3xl font-bold gradient-text mb-6">
              Processing Your Compatibility Assessment
            </h2>

            {/* Loading Animation */}
            <div className="flex justify-center space-x-2 mb-6">
              <div className="w-3 h-3 bg-primary rounded-full loading-dot"></div>
              <div className="w-3 h-3 bg-primary rounded-full loading-dot"></div>
              <div className="w-3 h-3 bg-primary rounded-full loading-dot"></div>
            </div>

            <p data-testid="text-loading-status" className="text-lg text-muted-foreground">
              {loadingTexts[currentTextIndex]}
            </p>
          </div>

          {/* Fake Progress Steps */}
          <div className="space-y-4 text-left">
            {steps.map((step, index) => (
              <div
                key={index}
                data-testid={`step-${index + 1}`}
                className={`flex items-center p-4 rounded-lg transition-all duration-500 ${
                  completedSteps.includes(index)
                    ? 'bg-accent opacity-100'
                    : 'bg-secondary/50 opacity-50'
                }`}
              >
                <CheckCircle className="text-primary mr-3 h-5 w-5" />
                <span className="text-sm font-medium">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
