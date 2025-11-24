import React from 'react';
import { TranslationResult } from '../types';

interface TranslationCardProps {
  item: TranslationResult;
}

export const TranslationCard: React.FC<TranslationCardProps> = ({ item }) => {
  return (
    <div className="w-full max-w-2xl mx-auto mb-6 group">
      <div className="relative bg-[#fdfbf7] border border-ink-200 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-500 overflow-hidden">
        
        {/* Decorative Borders (Vertical Text Layout Hint) */}
        <div className="absolute top-0 right-4 w-[1px] h-full bg-ink-100 opacity-50"></div>
        <div className="absolute top-0 right-1 w-[2px] h-full bg-ink-900 opacity-80"></div>
        
        <div className="p-6 md:p-8 flex flex-col gap-6">
          
          {/* Classical Output - Main Focus */}
          <div className="relative pl-4 border-l-4 border-seal-600">
            <h2 className="text-3xl md:text-4xl font-calligraphy text-ink-900 leading-relaxed tracking-wide">
              {item.classical}
            </h2>
            <p className="mt-2 text-sm text-ink-500 font-serif italic">
              {item.pinyin}
            </p>
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-ink-200 to-transparent"></div>

          {/* Modern Input & Explanation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-ink-400 font-bold">原文 / Original</span>
                <p className="text-ink-700 font-serif leading-relaxed">
                  {item.original}
                </p>
             </div>
             <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-ink-400 font-bold">释义 / Notes</span>
                <p className="text-ink-600 font-serif text-sm leading-relaxed">
                  {item.explanation}
                </p>
             </div>
          </div>
        </div>

        {/* Seal Stamp Decoration */}
        <div className="absolute bottom-4 right-6 opacity-80 mix-blend-multiply pointer-events-none transform rotate-[-12deg] group-hover:rotate-0 transition-transform duration-500">
          <div className="w-16 h-16 border-[3px] border-seal-600 rounded-sm flex items-center justify-center p-1">
            <div className="text-seal-600 font-calligraphy text-2xl leading-none text-center">
              文<br/>言
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};