import { useState } from "react";
import { CategorySelection } from "./components/CategorySelection";
import { Quiz } from "./components/Quiz";
import { Result } from "./components/Result";
import { categories, Category } from "./data/questions";
import { Stethoscope } from "lucide-react";

type View = "home" | "quiz" | "result";

export function App() {
  const [view, setView] = useState<View>("home");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [quizResult, setQuizResult] = useState<{ score: number; total: number } | null>(null);

  const handleSelectCategory = (categoryId: string) => {
    const category = categories.find((c) => c.id === categoryId);
    if (category) {
      setSelectedCategory(category);
      setView("quiz");
    }
  };

  const handleQuizFinish = (score: number, total: number) => {
    setQuizResult({ score, total });
    setView("result");
  };

  const handleRetry = () => {
    setView("quiz");
  };

  const handleHome = () => {
    setView("home");
    setSelectedCategory(null);
    setQuizResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 font-bold text-xl text-indigo-600 cursor-pointer"
            onClick={handleHome}
          >
            <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
              <Stethoscope size={20} />
            </div>
            <span className="hidden sm:inline">HealthQuiz MM</span>
            <span className="sm:hidden">HQ</span>
          </div>
          <div className="text-sm font-medium text-slate-500">
            ကျန်းမာရေးဗဟုသုတများ
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-8 px-4 flex flex-col items-center justify-center min-h-[calc(100vh-64px)]">
        {view === "home" && (
          <div className="animate-in fade-in duration-500 w-full flex flex-col items-center">
            <div className="text-center max-w-2xl mx-auto mb-8 space-y-4">
              <div className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-2">
                မြန်မာဘာသာဖြင့် လေ့လာပါ
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                ကျန်းမာရေးဆိုင်ရာ <br className="hidden md:block" />
                <span className="text-indigo-600">လွဲမှားမှုများနှင့် ဗဟုသုတ</span>
              </h1>
              <p className="text-lg text-slate-600">
                သင်သိထားတဲ့ ကျန်းမာရေးဗဟုသုတတွေက တကယ်ရောမှန်ကန်ရဲ့လား။ <br className="hidden sm:block"/>
                အောက်ပါကဏ္ဍများကို ရွေးချယ်ပြီး စမ်းသပ်ကြည့်လိုက်ပါ။
              </p>
            </div>
            <CategorySelection onSelectCategory={handleSelectCategory} />
          </div>
        )}

        {view === "quiz" && selectedCategory && (
          <Quiz
            key={selectedCategory.id} // Reset quiz state when category changes or retry
            category={selectedCategory}
            onFinish={handleQuizFinish}
            onBack={handleHome}
          />
        )}

        {view === "result" && quizResult && (
          <Result
            score={quizResult.score}
            total={quizResult.total}
            onRetry={handleRetry}
            onHome={handleHome}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-500 text-sm">
        <p>© 2024 HealthQuiz MM. ကျန်းမာရေးဗဟုသုတ တိုးပွားကြပါစေ။</p>
      </footer>
    </div>
  );
}
