/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import RecipeForm from './components/RecipeForm';
import RecipeDisplay from './components/RecipeDisplay';
import { generateRecipe, generateRecipeImage } from './services/geminiService';
import { ChefHat, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [recipe, setRecipe] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [secondaryImageUrl, setSecondaryImageUrl] = useState<string | null>(null);

  const handleGenerate = async (data: { name: string; language: 'english' | 'hindi', dietType: string, ingredients: string }) => {
    setIsLoading(true);
    try {
      const generatedText = await generateRecipe(data);
      setRecipe(generatedText);

      // Extract image prompt
      const promptMatch = generatedText.match(/## 🖼 Image Prompt \(IMPORTANT\)\n([\s\S]*?)(?:\n##|--- VARIATIONS ---|$)/);
      if (promptMatch && promptMatch[1]) {
        const imagePrompt = promptMatch[1].trim();
        const [url, secondaryUrl] = await Promise.all([
          generateRecipeImage(imagePrompt),
          generateRecipeImage(`A secondary architectural plating of a gourmet dish variation emphasizing textures and fresh ${data.ingredients.split(',')[0]}, studio lighting, dark background, 8k resolution`)
        ]);
        setImageUrl(url);
        setSecondaryImageUrl(secondaryUrl);
      }
    } catch (error) {
      console.error('Error generating recipe:', error);
      alert('Failed to generate recipe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setRecipe(null);
    setImageUrl(null);
    setSecondaryImageUrl(null);
  };

  return (
    <div className="min-h-screen bg-brand-bg text-slate-50 selection:bg-emerald-500/30">
      {/* Header */}
      <header className="px-6 py-8 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3 cursor-pointer" onClick={handleReset}>
          <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <ChefHat className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">CHEF.AI <span className="text-emerald-400 font-light text-sm ml-2">v2.4 Professional</span></h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest">Personalized Nutrition & Culinary Intelligence</p>
          </div>
        </div>
        <div className="hidden md:flex space-x-6 text-[10px] uppercase tracking-widest text-slate-400">
          <div className="flex flex-col items-end">
            <span className="text-emerald-400 font-bold">SYSTEM</span>
            <span className="text-slate-200">AI OPTIMIZED</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-slate-200">LANGUAGE</span>
            <span>{recipe ? 'LOCKED' : 'SELECTABLE'}</span>
          </div>
        </div>
      </header>

      <main className="px-6 pt-12 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {!recipe ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-12 mb-20"
            >
              <div className="text-center space-y-4">
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 bg-emerald-900/30 text-emerald-400 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-emerald-500/20"
                >
                  <Sparkles className="w-3 h-3" /> Professional Culinary Intelligence
                </motion.div>
                <h2 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-tight">
                  Personalized <span className="text-emerald-400 italic font-normal">Nutrition</span>
                </h2>
                <p className="text-slate-400 max-w-lg mx-auto text-base leading-relaxed">
                  Synthesizing culinary expertise with cutting-edge artificial intelligence 
                  to transform your kitchen experience into a precision instrument.
                </p>
              </div>

              <RecipeForm onSubmit={handleGenerate} isLoading={isLoading} />
            </motion.div>
          ) : (
            <RecipeDisplay 
              key="display"
              recipeContent={recipe} 
              imageUrl={imageUrl}
              secondaryImageUrl={secondaryImageUrl}
              onReset={handleReset}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 mt-20 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 text-[11px] text-slate-500 uppercase tracking-widest">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <ChefHat className="w-5 h-5 text-emerald-500" />
              <span className="text-lg font-bold tracking-tight">CHEF.AI</span>
            </div>
            <p className="leading-relaxed lowercase normal-case text-slate-400 text-xs">
              Autonomous culinary system providing high-fidelity recipes and precision nutritional analysis.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-emerald-400">Functions</h4>
            <ul className="space-y-2">
              <li className="hover:text-emerald-400 cursor-pointer">AI Generation</li>
              <li className="hover:text-emerald-400 cursor-pointer">Keto Calibration</li>
              <li className="hover:text-emerald-400 cursor-pointer">Ingredient Mapping</li>
            </ul>
          </div>
          <div className="space-y-4">
             <h4 className="font-bold text-emerald-400">Documentation</h4>
            <ul className="space-y-2">
              <li className="hover:text-emerald-400 cursor-pointer">Nutrition API</li>
              <li className="hover:text-emerald-400 cursor-pointer">Chef Protocols</li>
              <li className="hover:text-emerald-400 cursor-pointer">Core Basics</li>
            </ul>
          </div>
           <div className="space-y-4">
             <h4 className="font-bold text-emerald-400">Connectivity</h4>
            <ul className="space-y-2">
              <li className="hover:text-emerald-400 cursor-pointer">Status Feed</li>
              <li className="hover:text-emerald-400 cursor-pointer">System Logs</li>
              <li className="hover:text-emerald-400 cursor-pointer">Dispatch</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-600 uppercase tracking-widest">
          <p>© 2026 CHEF.AI SYSTEM v2.4. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <span className="hover:text-emerald-400 cursor-pointer">Protocol</span>
            <span className="hover:text-emerald-400 cursor-pointer">Terms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
