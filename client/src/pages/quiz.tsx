import { useState } from "react";
import { useLocation } from "wouter";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, User, MapPin, Calendar, Heart } from "lucide-react";
import type { QuizResponse } from "@shared/schema";

type QuestionKey = keyof QuizResponse;

interface Question {
  id: QuestionKey;
  text: string;
  options?: readonly string[];
  type: 'text' | 'number' | 'select';
  placeholder?: string;
  icon?: any;
}

const questions: Question[] = [
  // Personal Information Section
  {
    id: 'full_name',
    text: 'What is your full name?',
    type: 'text',
    placeholder: 'Enter your full name',
    icon: User
  },
  {
    id: 'age',
    text: 'What is your age?',
    type: 'number',
    placeholder: 'Enter your age',
    icon: Calendar
  },
  {
    id: 'gender',
    text: 'Please select your gender.',
    type: 'select',
    options: ['Male', 'Female', 'Other'],
    icon: User
  },
  {
    id: 'city',
    text: 'Which city do you live in?',
    type: 'text',
    placeholder: 'Enter your city',
    icon: MapPin
  },
  {
    id: 'state',
    text: 'Which state are you from?',
    type: 'text',
    placeholder: 'Enter your state',
    icon: MapPin
  },
  {
    id: 'relationship_status',
    text: 'What is your current relationship status?',
    type: 'select',
    options: ['Single', 'In a relationship', 'Married'],
    icon: Heart
  },
  
  // Compatibility Questions Section
  {
    id: 'first_date',
    text: 'What would be your ideal first date?',
    type: 'select',
    options: ['Coffee & Deep Conversation', 'Movie & Dinner', 'Adventure Activity', 'Home Cooking Together', 'Just Netflix & Chill'],
    icon: Heart
  },
  {
    id: 'love_language',
    text: 'What is your primary love language?',
    type: 'select',
    options: ['Words of Affirmation', 'Acts of Service', 'Receiving Gifts', 'Quality Time', 'Physical Touch'],
    icon: Heart
  },
  {
    id: 'deal_breaker',
    text: 'What would be your biggest deal-breaker?',
    type: 'select',
    options: ['Bad Hygiene', 'Constant Phone Usage', 'Rude to Service Staff', 'No Sense of Humor', 'Different Life Goals'],
    icon: Heart
  }
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizResponse>>({});
  const [currentValue, setCurrentValue] = useState<string | number>("");
  const [, setLocation] = useLocation();

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const IconComponent = question.icon;

  const updateAnswer = (value: string | number) => {
    setCurrentValue(value);
    if (question.type === 'number') {
      setAnswers(prev => ({ ...prev, [question.id]: Number(value) }));
    } else {
      setAnswers(prev => ({ ...prev, [question.id]: value }));
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      const nextQuestionId = questions[currentQuestion + 1].id;
      const nextValue = answers[nextQuestionId];
      setCurrentValue(nextValue || "");
    } else {
      // Add timestamp and store answers in sessionStorage
      const finalAnswers = {
        ...answers,
        timestamp: new Date().toISOString()
      };
      sessionStorage.setItem('quizAnswers', JSON.stringify(finalAnswers));
      setLocation("/loading");
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
      const prevQuestionId = questions[currentQuestion - 1].id;
      const prevValue = answers[prevQuestionId];
      setCurrentValue(prevValue || "");
    }
  };

  const isCurrentQuestionAnswered = () => {
    const answer = answers[question.id];
    if (question.type === 'number') {
      return typeof answer === 'number' && answer > 0;
    }
    return typeof answer === 'string' && answer.trim().length > 0;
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
          <div className="flex items-center justify-center mb-6">
            <IconComponent className="text-primary mr-3 h-8 w-8" />
            <h2 data-testid="text-question" className="text-2xl md:text-3xl font-bold text-foreground text-center">
              {question.text}
            </h2>
          </div>

          {/* Question Input Area */}
          <div className="mb-8">
            {question.type === 'text' && (
              <input
                type="text"
                value={currentValue}
                onChange={(e) => updateAnswer(e.target.value)}
                placeholder={question.placeholder}
                data-testid="input-text"
                className="w-full p-4 border-2 border-border rounded-xl focus:border-primary focus:outline-none transition-colors text-lg"
              />
            )}

            {question.type === 'number' && (
              <input
                type="number"
                value={currentValue}
                onChange={(e) => updateAnswer(e.target.value)}
                placeholder={question.placeholder}
                min="13"
                max="99"
                data-testid="input-number"
                className="w-full p-4 border-2 border-border rounded-xl focus:border-primary focus:outline-none transition-colors text-lg"
              />
            )}

            {question.type === 'select' && (
              <div className="space-y-4">
                {question.options?.map((option, index) => (
                  <button
                    key={option}
                    data-testid={`button-option-${index}`}
                    onClick={() => updateAnswer(option)}
                    className={`option-button w-full p-4 text-left rounded-xl hover:shadow-md transition-all ${
                      currentValue === option ? 'selected' : ''
                    }`}
                  >
                    <div className="flex items-center">
                      <div className="w-6 h-6 border-2 border-current rounded-full mr-4 flex items-center justify-center">
                        <div 
                          className={`w-2 h-2 bg-current rounded-full transition-opacity ${
                            currentValue === option ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </div>
                      {option}
                    </div>
                  </button>
                ))}
              </div>
            )}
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
              disabled={!isCurrentQuestionAnswered()}
              className="ml-auto px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentQuestion === questions.length - 1 ? 'Complete Assessment' : 'Continue'}
              <ArrowRight className="ml-2 h-4 w-4 inline" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
