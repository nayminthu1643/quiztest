import React, { useState, useEffect, useRef } from "react";
import { Category } from "../data/questions";
import { Timer, ArrowRight, CheckCircle, XCircle, RefreshCw } from "lucide-react";
import { cn } from "../utils/cn";

interface QuizProps {
  category: Category;
  onFinish: (score: number, total: number, answers: any[]) => void;
  onBack: () => void;
}

export const Quiz: React.FC<QuizProps> = ({ category, onFinish, onBack }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [answers, setAnswers] = useState<any[]>([]);

  const timerRef = useRef<number | null>(null);

  const currentQuestion = category.questions[currentQuestionIndex];
  const totalQuestions = category.questions.length;

  useEffect(() => {
    if (!isAnswered && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isAnswered) {
      handleTimeUp();
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timeLeft, isAnswered]);

  const handleTimeUp = () => {
    setIsAnswered(true);
    // Record as unanswered/incorrect
    setAnswers([
      ...answers,
      {
        questionId: currentQuestion.id,
        selectedOption: -1,
        correct: false,
        timeSpent: 15,
      },
    ]);
  };

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;

    setSelectedOption(index);
    setIsAnswered(true);
    
    const isCorrect = index === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setAnswers([
      ...answers,
      {
        questionId: currentQuestion.id,
        selectedOption: index,
        correct: isCorrect,
        timeSpent: 15 - timeLeft,
      },
    ]);
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setTimeLeft(15);
    } else {
      onFinish(score, totalQuestions, answers);
    }
  };

  const progressPercentage = ((currentQuestionIndex) / totalQuestions) * 100;
  const timePercentage = (timeLeft / 15) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-slate-500 hover:text-slate-800 text-sm font-medium flex items-center gap-1"
        >
          <RefreshCw size={14} /> အမျိုးအစားပြောင်းမယ်
        </button>
        <div className="text-sm font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
          {category.title}
        </div>
        <div className="text-slate-500 text-sm font-medium">
          {currentQuestionIndex + 1} / {totalQuestions}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-slate-100 rounded-full mb-8 overflow-hidden">
        <div
          className="h-full bg-indigo-500 transition-all duration-300 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 md:p-8 relative overflow-hidden">
        {/* Timer Bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-100">
          <div
            className={cn(
              "h-full transition-all duration-1000 ease-linear",
              timeLeft > 5 ? "bg-emerald-500" : "bg-rose-500"
            )}
            style={{ width: `${timePercentage}%` }}
          />
        </div>

        <div className="flex justify-between items-start mb-6 mt-2">
          <h3 className="text-xl md:text-2xl font-bold text-slate-800 leading-relaxed">
            {currentQuestion.text}
          </h3>
          <div className={cn(
            "flex items-center gap-1 font-mono font-bold text-lg",
            timeLeft <= 5 ? "text-rose-500" : "text-emerald-500"
          )}>
            <Timer size={20} />
            <span>{timeLeft}s</span>
          </div>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            let optionStyle = "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50";
            let icon = null;

            if (isAnswered) {
              if (index === currentQuestion.correctAnswer) {
                optionStyle = "border-emerald-500 bg-emerald-50 text-emerald-800";
                icon = <CheckCircle size={20} className="text-emerald-500" />;
              } else if (index === selectedOption) {
                optionStyle = "border-rose-500 bg-rose-50 text-rose-800";
                icon = <XCircle size={20} className="text-rose-500" />;
              } else {
                optionStyle = "border-slate-100 opacity-50";
              }
            } else if (selectedOption === index) {
              optionStyle = "border-indigo-500 bg-indigo-50";
            }

            return (
              <button
                key={index}
                onClick={() => handleOptionSelect(index)}
                disabled={isAnswered}
                className={cn(
                  "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex justify-between items-center font-medium text-lg",
                  optionStyle
                )}
              >
                <span>{option}</span>
                {icon}
              </button>
            );
          })}
        </div>

        {/* Explanation & Next Button */}
        {isAnswered && (
          <div className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6">
              <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                <span className="text-indigo-500">💡</span> ရှင်းလင်းချက်
              </h4>
              <p className="text-slate-700 leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {currentQuestionIndex < totalQuestions - 1 ? "နောက်တစ်ပုဒ်" : "ရလဒ်ကြည့်မယ်"} <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
