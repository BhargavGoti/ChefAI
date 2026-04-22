import { useState } from 'react';
import { ChefHat, Utensils, Languages, Leaf, Flame, HelpCircle, Check, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { INGREDIENT_CATEGORIES } from '../constants';

interface RecipeFormProps {
  onSubmit: (data: { name: string; language: 'english' | 'hindi', dietType: string, ingredients: string }) => void;
  isLoading: boolean;
}

export default function RecipeForm({ onSubmit, isLoading }: RecipeFormProps) {
  const [name, setName] = useState('');
  const [language, setLanguage] = useState<'english' | 'hindi'>('english');
  const [dietType, setDietType] = useState('veg');
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [customIngredient, setCustomIngredient] = useState('');

  const toggleIngredient = (item: string) => {
    setSelectedIngredients(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const addCustomIngredient = () => {
    if (customIngredient && !selectedIngredients.includes(customIngredient)) {
      setSelectedIngredients(prev => [...prev, customIngredient]);
      setCustomIngredient('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || selectedIngredients.length === 0) return;
    onSubmit({ name, language, dietType, ingredients: selectedIngredients.join(', ') });
  };

  const dietOptions = [
    { id: 'veg', label: 'Vegetarian', icon: <Leaf className="w-4 h-4" /> },
    { id: 'non-veg', label: 'Non-Veg', icon: <Utensils className="w-4 h-4" /> },
    { id: 'vegan', label: 'Vegan', icon: <Leaf className="w-4 h-4 text-emerald-400" /> },
    { id: 'keto', label: 'Keto', icon: <Flame className="w-4 h-4 text-orange-500" /> },
    { id: 'diet', label: 'Diet/Low-Cal', icon: <HelpCircle className="w-4 h-4 text-blue-500" /> },
  ];

  return (
    <motion.form 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-8 rounded-3xl shadow-2xl max-w-4xl mx-auto"
      onSubmit={handleSubmit}
    >
      <div className="grid md:grid-cols-2 gap-10">
        {/* Left Column: Basic Info */}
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
              {['english', 'hindi'].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang as any)}
                  className={`flex-1 py-3 px-4 rounded-xl border text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                    language === lang ? 'bg-emerald-500 border-emerald-500 text-slate-900 font-black shadow-lg shadow-emerald-500/20' : 'bg-slate-900/50 border-white/10 text-slate-400'
                  }`}
                >
                  <Languages className="w-4 h-4" /> {lang === 'english' ? 'English' : 'हिंदी'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-2">Dietary Calibration</label>
            <div className="grid grid-cols-2 gap-3">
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

          <div className="pt-6">
             <button
              type="submit"
              disabled={isLoading || selectedIngredients.length === 0}
              className={`w-full py-4 rounded-xl bg-emerald-500 text-slate-900 font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-slate-900"></div>
              ) : (
                <><ChefHat className="w-5 h-5" /> Execute Generation</>
              )}
            </button>
            {selectedIngredients.length === 0 && !isLoading && (
              <p className="text-[10px] text-center text-rose-400 mt-2 font-bold uppercase tracking-widest animate-pulse">Select ingredients to proceed</p>
            )}
          </div>
        </div>

        {/* Right Column: Ingredient Selection */}
        <div className="space-y-6">
          <label className="block text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-2">Pantry Data Input (Select Items)</label>
          
          <div className="glass rounded-2xl overflow-hidden border border-white/5 h-[400px] flex flex-col">
            <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
              {INGREDIENT_CATEGORIES.map((cat) => (
                <div key={cat.name}>
                  <h4 className="text-[9px] text-slate-500 uppercase tracking-widest font-bold mb-3 border-b border-white/5 pb-1">{cat.name}</h4>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => {
                      const isSelected = selectedIngredients.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleIngredient(item)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all border ${
                            isSelected 
                              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                              : 'bg-slate-800/50 border-white/5 text-slate-400 hover:border-white/20'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 inline mr-1" />}
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-black/20 border-t border-white/5">
              <div className="flex gap-2">
                <input 
                  type="text"
                  value={customIngredient}
                  onChange={(e) => setCustomIngredient(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomIngredient())}
                  placeholder="Other ingredient..."
                  className="flex-1 bg-slate-900 px-3 py-2 rounded-lg border border-white/10 text-[10px] text-white focus:outline-none"
                />
                <button 
                  type="button"
                  onClick={addCustomIngredient}
                  className="p-2 bg-emerald-500 text-slate-900 rounded-lg"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Active Stack:</span>
            {selectedIngredients.length === 0 && <span className="text-[9px] text-slate-600 italic">Empty</span>}
            {selectedIngredients.map(item => (
              <span key={item} className="text-[9px] text-emerald-400 bg-emerald-900/20 px-2 py-0.5 rounded border border-emerald-500/20">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.form>
  );
}
