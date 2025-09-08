import { useState } from "react";
import { useLocation } from "wouter";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { QuizResponse } from "@shared/schema";

type QuestionKey = keyof QuizResponse;

interface Question {
  id: QuestionKey;
  text: string;
  options: readonly string[];
}

const questions: Question[] = [
  {
    id: 'gender',
    text: 'Aap apne gender select kijiye.',
    options: ['Male', 'Female', 'Other']
  },
  {
    id: 'age',
    text: 'Aapki age kya hai?',
    options: ['Under 18', '18-25', '26-30', '31-35', '36+']
  },
  {
    id: 'first_date',
    text: 'Tumhara ideal first date kya hai?',
    options: ['Coffee & Deep Conversation', 'Movie & Dinner', 'Adventure Activity', 'Home Cooking Together', 'Just Netflix & Chill']
  },
  {
    id: 'love_language',
    text: 'Tumhara love language kya hai?',
    options: ['Words of Affirmation', 'Acts of Service', 'Receiving Gifts', 'Quality Time', 'Physical Touch']
  },
  {
    id: 'deal_breaker',
    text: 'Sabse bada deal-breaker kya hai?',
    options: ['Bad Hygiene', 'Constant Phone Usage', 'Rude to Service Staff', 'No Sense of Humor', 'Different Life Goals']
  },
  {
    id: 'relationship_status',
    text: 'Aapka relationship status kya hai?',
    options: ['Single', 'In a relationship', 'Married']
  }
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizResponse>>({});
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [, setLocation] = useLocation();

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const selectOption = (option: string) => {
    setSelectedOption(option);
    setAnswers(prev => ({ ...prev, [question.id]: option }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      const nextQuestionId = questions[currentQuestion + 1].id;
      setSelectedOption(answers[nextQuestionId] || "");
    } else {
      // Store answers in sessionStorage and navigate to loading
      sessionStorage.setItem('quizAnswers', JSON.stringify(answers));
      setLocation("/loading");
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
      const prevQuestionId = questions[currentQuestion - 1].id;
      setSelectedOption(answers[prevQuestionId] || "");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl mx-auto w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">Progress</span>
            <span data-testid="text-progress" className="text-sm font-medium text-primary">
              {currentQuestion + 1} of {questions.length}
            </span>
          </div>
          <Progress value={progress} className="w-full" />
        </div>

        {/* Quiz Card */}
        <div className="quiz-card rounded-2xl shadow-2xl p-8 md:p-10 slide-up">
          <h2 data-testid="text-question" className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            {question.text}
          </h2>

          {/* Question Options */}
          <div className="space-y-4 mb-8">
            {question.options.map((option, index) => (
              <button
                key={option}
                data-testid={`button-option-${index}`}
                onClick={() => selectOption(option)}
                className={`option-button w-full p-4 text-left rounded-xl hover:shadow-md transition-all ${
                  selectedOption === option ? 'selected' : ''
                }`}
              >
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-current rounded-full mr-4 flex items-center justify-center">
                    <div 
                      className={`w-2 h-2 bg-current rounded-full transition-opacity ${
                        selectedOption === option ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </div>
                  {option}
                </div>
              </button>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center">
            {currentQuestion > 0 && (
              <button
                data-testid="button-previous"
                onClick={previousQuestion}
                className="px-6 py-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="mr-2 h-4 w-4 inline" />
                Previous
              </button>
            )}
            <button
              data-testid="button-next"
              onClick={nextQuestion}
              disabled={!selectedOption}
              className="ml-auto px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next pe click karo
              <ArrowRight className="ml-2 h-4 w-4 inline" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
