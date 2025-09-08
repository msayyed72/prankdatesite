import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Flame, RotateCcw, Share } from "lucide-react";
import type { RoastResponse } from "@shared/schema";

export default function ResultsPage() {
  const [results, setResults] = useState<RoastResponse | null>(null);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const resultsStr = sessionStorage.getItem('quizResults');
    if (!resultsStr) {
      setLocation("/");
      return;
    }
    
    setResults(JSON.parse(resultsStr));
  }, [setLocation]);

  const restartQuiz = () => {
    sessionStorage.removeItem('quizAnswers');
    sessionStorage.removeItem('quizResults');
    setLocation("/");
  };

  const shareResults = async () => {
    const shareData = {
      title: "Cupid's Arrow - Compatibility Quiz Results",
      text: "I just took this hilarious compatibility quiz! 😂",
      url: window.location.origin
    };

    if (navigator.share && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        // User cancelled sharing
      }
    } else {
      // Fallback - copy to clipboard
      try {
        await navigator.clipboard.writeText(`Check out this funny compatibility quiz: ${window.location.origin}`);
        alert("Link copied to clipboard! Share it with your friends 📱");
      } catch (error) {
        // Fallback for older browsers
        alert("Copy this link to share: " + window.location.origin);
      }
    }
  };

  if (!results) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 fade-in">
      <div className="max-w-2xl mx-auto text-center">
        <div className="quiz-card rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-500 to-orange-500 rounded-full shadow-lg mb-6">
              <Flame className="text-white h-8 w-8" />
            </div>
            <h2 className="text-3xl font-bold text-red-600 mb-6">
              Your Compatibility Report 🔥
            </h2>

            {/* Roast Content */}
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg text-left mb-8">
              <p data-testid="text-roast" className="text-lg text-red-800 font-medium leading-relaxed">
                {results.roast}
              </p>
            </div>

            {/* Fake Compatibility Score */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div data-testid="score-romance" className="text-2xl font-bold text-red-600">
                  {results.scores.romance}%
                </div>
                <div className="text-sm text-red-700">Romance Score</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div data-testid="score-life-skills" className="text-2xl font-bold text-red-600">
                  {results.scores.lifeSkills}%
                </div>
                <div className="text-sm text-red-700">Life Skills</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div data-testid="score-adulting" className="text-2xl font-bold text-red-600">
                  {results.scores.adulting}%
                </div>
                <div className="text-sm text-red-700">Adulting Level</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={restartQuiz}
              data-testid="button-restart"
              className="w-full px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-all"
            >
              <RotateCcw className="mr-2 h-4 w-4 inline" />
              Take Quiz Again 🔄
            </button>
            <button
              onClick={shareResults}
              data-testid="button-share"
              className="w-full px-8 py-3 border-2 border-primary text-primary font-semibold rounded-xl hover:bg-accent transition-all"
            >
              <Share className="mr-2 h-4 w-4 inline" />
              Share Results 📱
            </button>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 text-xs text-muted-foreground">
            <p data-testid="text-disclaimer">
              * This is a humorous compatibility quiz for entertainment purposes only. Results are not scientifically accurate. 😄
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
