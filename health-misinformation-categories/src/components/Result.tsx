import React from "react";
import { Trophy, RotateCcw, Home } from "lucide-react";
import { cn } from "../utils/cn";

interface ResultProps {
  score: number;
  total: number;
  onRetry: () => void;
  onHome: () => void;
}

export const Result: React.FC<ResultProps> = ({ score, total, onRetry, onHome }) => {
  const percentage = (score / total) * 100;
  
  let message = "";
  let colorClass = "";
  
  if (percentage === 100) {
    message = "အံ့ဩစရာပါ! သင်က ကျန်းမာရေးဗဟုသုတပြည့်ဝသူတစ်ယောက်ပဲ!";
    colorClass = "text-emerald-600";
  } else if (percentage >= 80) {
    message = "သိပ်ကောင်းပါတယ်! သင့်ရဲ့ဗဟုသုတက အားရစရာပါပဲ။";
    colorClass = "text-indigo-600";
  } else if (percentage >= 50) {
    message = "မဆိုးပါဘူး! ဒါပေမယ့် လေ့လာစရာလေးတွေ ကျန်နေပါသေးတယ်။";
    colorClass = "text-amber-600";
  } else {
    message = "စိတ်မပျက်ပါနဲ့! အခုပဲ အမှန်တရားတွေကို လေ့လာခွင့်ရသွားပြီလေ။";
    colorClass = "text-rose-600";
  }

  return (
    <div className="w-full max-w-md mx-auto p-4 text-center animate-in zoom-in duration-300">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-yellow-200 rounded-full blur-xl opacity-50 animate-pulse"></div>
            <div className="bg-gradient-to-br from-yellow-100 to-yellow-50 p-6 rounded-full border-4 border-white shadow-lg relative z-10">
              <Trophy size={64} className="text-yellow-500" />
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-slate-800 mb-2">သင့်ရမှတ်</h2>
        <div className="text-6xl font-black text-slate-900 mb-4 tracking-tight">
          <span className={colorClass}>{score}</span>
          <span className="text-2xl text-slate-400 font-bold ml-1">/{total}</span>
        </div>

        <p className={cn("font-medium text-lg mb-8 leading-relaxed", colorClass)}>
          {message}
        </p>

        <div className="space-y-3">
          <button
            onClick={onRetry}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw size={18} /> ပြန်ဖြေမယ်
          </button>
          
          <button
            onClick={onHome}
            className="w-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <Home size={18} /> ပင်မစာမျက်နှာ
          </button>
        </div>
      </div>
    </div>
  );
};
