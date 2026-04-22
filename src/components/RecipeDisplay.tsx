import { motion } from 'motion/react';
import { ChefHat, Share2, Download, RefreshCcw, Image as ImageIcon } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface RecipeDisplayProps {
  recipeContent: string;
  imageUrl: string | null;
  secondaryImageUrl: string | null;
  onReset: () => void;
}

export default function RecipeDisplay({ recipeContent, imageUrl, secondaryImageUrl, onReset }: RecipeDisplayProps) {
  // Filter out the "Image Prompt" section from the text so it's not visible to the user
  const sanitizedContent = recipeContent.replace(/## 🖼 Image Prompt \(IMPORTANT\)\n([\s\S]*?)(?:\n##|--- VARIATIONS ---|$)/, '').trim();

  // Split primary recipe and variations
  const [mainRecipe, ...variationsParts] = sanitizedContent.split('--- VARIATIONS ---');
  
  const variationsText = variationsParts.join('--- VARIATIONS ---');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto space-y-12 pb-20"
    >
      <div className="flex justify-between items-center glass p-4 rounded-2xl shadow-sm border border-white/5">
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 font-bold uppercase tracking-widest text-[10px] transition-colors"
        >
          <RefreshCcw className="w-4 h-4" /> Reset System
        </button>
        <div className="flex gap-4">
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors"><Share2 className="w-5 h-5 text-slate-400" /></button>
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors"><Download className="w-5 h-5 text-slate-400" /></button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Sidebar Left: Variations & Tips */}
        <aside className="col-span-12 lg:col-span-3 space-y-6 order-2 lg:order-1">
          {secondaryImageUrl && (
            <div className="glass rounded-2xl overflow-hidden border border-white/5 p-2 transition-transform hover:scale-[1.02]">
               <img 
                src={secondaryImageUrl} 
                alt="Variation preview" 
                className="w-full h-48 object-cover rounded-xl grayscale-30 brightness-110"
                referrerPolicy="no-referrer"
              />
              <p className="text-[9px] text-emerald-400 font-bold uppercase mt-2 text-center tracking-widest">Neural Rendering: Alternative 01</p>
            </div>
          )}

          {variationsText && variationsText.trim() && (
            <section className="glass p-6 rounded-3xl space-y-6">
              <h2 className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold mb-4">Functional Variations</h2>
              <div className="space-y-6">
                {variationsText.split('### Variation').map((variation, i) => (
                  variation.trim() && (
                    <div key={i} className="group">
                       <ReactMarkdown>{'### Idea' + variation}</ReactMarkdown>
                    </div>
                  )
                ))}
              </div>
            </section>
          )}

          <div className="bg-emerald-900/20 p-5 rounded-2xl border border-emerald-500/20 accent-border">
            <p className="text-[10px] text-emerald-400 font-black uppercase mb-1">System Optimization</p>
            <p className="text-[11px] italic text-slate-300">
              "Maintain high-fidelity measurements to ensure optimal nutritional outcome."
            </p>
          </div>
        </aside>

        {/* Center: Main Recipe */}
        <article className="col-span-12 lg:col-span-6 glass rounded-[2.5rem] overflow-hidden flex flex-col order-1 lg:order-2">
          <div className="h-48 bg-gradient-to-r from-emerald-600 to-teal-800 relative">
            <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px'}}></div>
            {imageUrl && (
              <div className="absolute -bottom-10 left-10">
                <div className="bg-slate-900 p-2 rounded-2xl shadow-2xl border border-white/10 group relative transition-transform hover:scale-105">
                  <img 
                    src={imageUrl} 
                    alt="Recipe preview" 
                    className="w-24 h-24 rounded-xl object-cover filter grayscale-50"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-0 right-0 p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ImageIcon className="w-3 h-3 text-emerald-400" />
                  </div>
                </div>
              </div>
            )}
            <div className="absolute top-6 right-8 flex space-x-3">
              <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold border border-white/10 uppercase tracking-widest text-slate-300">Analysis Active</div>
              <div className="bg-emerald-500 text-slate-900 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Protocol Verified</div>
            </div>
          </div>

          <div className="mt-12 p-8 md:p-12 recipe-content">
            <ReactMarkdown>{mainRecipe}</ReactMarkdown>
          </div>
        </article>

        {/* Sidebar Right: Analytics */}
        <aside className="col-span-12 lg:col-span-3 space-y-6 order-3">
          <section className="glass p-6 rounded-3xl">
            <h2 className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold mb-4">Nutritional Analytics</h2>
            <div className="space-y-4">
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold">ALPHA</span>
                <span className="text-[10px] text-slate-500 mb-1 uppercase tracking-widest">Recipe Class</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                <div className="bg-slate-800/40 p-3 rounded-xl border border-white/5">
                  <p className="text-[9px] text-slate-500 mb-1 uppercase tracking-widest">Calibration Status</p>
                  <p className="text-xs font-bold text-emerald-400">OPTIMIZED FOR DIET</p>
                </div>
              </div>
            </div>
          </section>

          <section className="glass p-6 rounded-3xl">
            <h2 className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold mb-3">AI Visualization Engine</h2>
            <div className="bg-black/40 p-4 rounded-xl border border-white/5 space-y-4">
              <p className="text-[10px] text-slate-400 leading-relaxed italic">
                Synthetic neural rendering based on ingredient vector analysis and kitchen environment variables.
              </p>
              {secondaryImageUrl && (
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-1 bg-emerald-500 rounded-full" />
                  <div className="h-1 bg-emerald-500 rounded-full" />
                </div>
              )}
            </div>
          </section>

          <button className="w-full bg-emerald-500 text-slate-900 rounded-2xl p-5 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-1">Execute Protocol</p>
            <p className="text-[9px] font-bold opacity-70 leading-none">Sync with Hardware Terminals</p>
          </button>
        </aside>
      </div>
    </motion.div>
  );
}
