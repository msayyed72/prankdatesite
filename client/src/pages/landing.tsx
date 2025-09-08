import { Heart, Brain, Shield, Clock, Users, Star, Lock, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

export default function LandingPage() {
  const [, setLocation] = useLocation();

  const startQuiz = () => {
    setLocation("/quiz");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 fade-in">
      <div className="max-w-2xl mx-auto text-center">
        <div className="quiz-card rounded-2xl shadow-2xl p-8 md:p-12">
          {/* Logo/Brand */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-pink-500 rounded-full shadow-lg mb-4">
              <Heart className="text-white text-3xl h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              Cupid's Arrow
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              India's first AI-powered compatibility assessment platform.{" "}
              <strong className="text-primary">Advanced psychometric analysis</strong> designed to understand your personality before meaningful connections.
            </p>
          </div>

          {/* Features Section */}
          <div className="grid md:grid-cols-3 gap-6 mb-8 text-sm">
            <div className="flex flex-col items-center p-4">
              <Brain className="text-primary text-2xl mb-3 h-8 w-8" />
              <span className="font-medium text-foreground">Advanced AI Analysis</span>
            </div>
            <div className="flex flex-col items-center p-4">
              <Shield className="text-primary text-2xl mb-3 h-8 w-8" />
              <span className="font-medium text-foreground">Completely Confidential</span>
            </div>
            <div className="flex flex-col items-center p-4">
              <Clock className="text-primary text-2xl mb-3 h-8 w-8" />
              <span className="font-medium text-foreground">Quick & Comprehensive</span>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={startQuiz}
            data-testid="button-start-quiz"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-pink-500 text-primary-foreground font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 text-lg"
          >
            Start Compatibility Assessment
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>

          {/* Trust Indicators */}
          <div className="mt-8 flex items-center justify-center space-x-6 text-xs text-muted-foreground">
            <span className="flex items-center">
              <Users className="mr-1 h-4 w-4" /> 10K+ Users
            </span>
            <span className="flex items-center">
              <Star className="mr-1 h-4 w-4" /> 4.8 Rating
            </span>
            <span className="flex items-center">
              <Lock className="mr-1 h-4 w-4" /> Secure
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
