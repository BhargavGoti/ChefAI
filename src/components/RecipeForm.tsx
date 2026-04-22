import { useState } from 'react';
import { ChefHat, Utensils, Languages, Leaf, Flame, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface RecipeFormProps {
  onSubmit: (data: { name: string; language: 'english' | 'hindi', dietType: string, ingredients: string }) => void;
  isLoading: boolean;
}

export default function RecipeForm({ onSubmit, isLoading }: RecipeFormProps) {
  const [name, setName] = useState('');
  const [language, setLanguage] = useState<'english' | 'hindi'>('english');
  const [dietType, setDietType] = useState('veg');
  const [ingredients, setIngredients] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !ingredients) return;
    onSubmit({ name, language, dietType, ingredients });
  };

  const dietOptions = [
    { id: 'veg', label: 'Vegetarian', icon: <Leaf className="w-4 h-4" /> },
    { id: 'non-veg', label: 'Non-Vegetarian', icon: <Utensils className="w-4 h-4" /> },
    { id: 'vegan', label: 'Vegan', icon: <Leaf className="w-4 h-4 text-green-600" /> },
    { id: 'keto', label: 'Keto', icon: <Flame className="w-4 h-4 text-orange-500" /> },
    { id: 'diet', label: 'Diet/Low-Cal', icon: <HelpCircle className="w-4 h-4 text-blue-500" /> },
  ];

  return (
    <motion.form 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-8 rounded-3xl shadow-2xl max-w-2xl mx-auto"
      onSubmit={handleSubmit}
    >
      <div className="space-y-6">
        <div className="accent-border pl-4">
          <label className="block text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-2">User Identity</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="System access name..."
            className="w-full bg-slate-900/50 px-4 py-3 rounded-xl border border-white/10 text-white placeholder:text-slate-600 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-2">Language Protocol</label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setLanguage('english')}
              className={`flex-1 py-3 px-4 rounded-xl border text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                language === 'english' ? 'bg-emerald-500 border-emerald-500 text-slate-900 font-black shadow-lg shadow-emerald-500/20' : 'bg-slate-900/50 border-white/10 text-slate-400'
              }`}
            >
              <Languages className="w-4 h-4" /> English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hindi')}
              className={`flex-1 py-3 px-4 rounded-xl border text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                language === 'hindi' ? 'bg-emerald-500 border-emerald-500 text-slate-900 font-black shadow-lg shadow-emerald-500/20' : 'bg-slate-900/50 border-white/10 text-slate-400'
              }`}
            >
              <Languages className="w-4 h-4" /> हिंदी
            </button>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-2">Dietary Calibration</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {dietOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setDietType(option.id)}
                className={`py-3 px-3 rounded-xl border transition-all flex items-center gap-2 text-[10px] uppercase font-bold tracking-tight ${
                  dietType === option.id ? 'bg-slate-50 border-white text-slate-900 shadow-xl' : 'bg-slate-900/50 border-white/10 text-slate-400 hover:border-white/30'
                }`}
              >
                {option.icon} {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="accent-border pl-4">
          <label className="block text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-2">Pantry Data Input</label>
          <textarea
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="Enter inventory: potato, onion, tomato..."
            className="w-full bg-slate-900/50 px-4 py-3 rounded-xl border border-white/10 text-white placeholder:text-slate-600 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all h-32 resize-none text-sm"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 rounded-xl bg-emerald-500 text-slate-900 font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-slate-900"></div>
          ) : (
            <><ChefHat className="w-5 h-5" /> Execute Generation</>
          )}
        </button>
      </div>
    </motion.form>
  );
}
