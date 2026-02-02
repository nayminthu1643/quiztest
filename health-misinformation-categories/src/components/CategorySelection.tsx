import React from "react";
import { categories } from "../data/questions";
import * as Icons from "lucide-react";

interface CategorySelectionProps {
  onSelectCategory: (categoryId: string) => void;
}

export const CategorySelection: React.FC<CategorySelectionProps> = ({
  onSelectCategory,
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-slate-800">
        သိလိုသော ကျန်းမာရေးကဏ္ဍကို ရွေးချယ်ပါ
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((category) => {
          // Dynamically get the icon component
          const IconComponent = (Icons as any)[category.icon] || Icons.HelpCircle;

          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 hover:border-indigo-200 group"
            >
              <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <IconComponent size={32} />
              </div>
              <span className="font-semibold text-slate-700 text-center group-hover:text-indigo-700 transition-colors">
                {category.title}
              </span>
              <span className="text-xs text-slate-400 mt-2">
                {category.questions.length} မေးခွန်း
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
