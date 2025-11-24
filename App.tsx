import React, { useState, useRef, useEffect } from 'react';
import { InkBackground } from './components/InkBackground';
import { InputArea } from './components/InputArea';
import { TranslationCard } from './components/TranslationCard';
import { translateToClassical } from './services/geminiService';
import { TranslationResult, AppState } from './types';

const App: React.FC = () => {
  const [history, setHistory] = useState<TranslationResult[]>([]);
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleTranslate = async (text: string) => {
    setAppState(AppState.PROCESSING);
    try {
      const result = await translateToClassical(text);
      const newItem: TranslationResult = {
        id: crypto.randomUUID(),
        original: text,
        classical: result.classical,
        pinyin: result.pinyin,
        explanation: result.explanation,
        timestamp: Date.now(),
      };
      
      setHistory((prev) => [newItem, ...prev]);
      setAppState(AppState.IDLE);
    } catch (error) {
      console.error(error);
      setAppState(AppState.ERROR);
      // Reset to IDLE after a short delay so user can try again
      setTimeout(() => setAppState(AppState.IDLE), 3000);
    }
  };

  // Scroll to top of list when new item is added
  useEffect(() => {
    if (history.length > 0 && scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [history]);

  return (
    <div className="min-h-screen font-serif text-ink-900 bg-paper-texture relative flex flex-col">
      <InkBackground />

      {/* Header */}
      <header className="relative z-10 pt-12 pb-6 text-center">
        <h1 className="text-5xl md:text-6xl font-calligraphy text-ink-900 mb-2 drop-shadow-sm">
          古韻 · 文言
        </h1>
        <p className="text-ink-500 tracking-[0.2em] text-sm md:text-base uppercase">
          Voice to Classical Chinese Translator
        </p>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative z-10 w-full max-w-4xl mx-auto px-4 overflow-hidden">
        
        {/* Input Section - Sticky */}
        <div className="mb-8 shrink-0">
          <InputArea 
            onTranslate={handleTranslate} 
            isProcessing={appState === AppState.PROCESSING} 
          />
          {appState === AppState.ERROR && (
             <div className="text-center mt-2 text-seal-600 text-sm animate-pulse">
               Translation failed. Please try again.
             </div>
          )}
        </div>

        {/* Results List - Scrollable */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto pb-20 no-scrollbar mask-image-gradient"
        >
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 opacity-40">
              <div className="w-24 h-24 border-2 border-ink-300 rounded-full flex items-center justify-center mb-4">
                <span className="font-calligraphy text-4xl text-ink-300">空</span>
              </div>
              <p className="text-ink-400">Record or type to begin your journey.</p>
            </div>
          ) : (
            history.map((item) => (
              <TranslationCard key={item.id} item={item} />
            ))
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-ink-400 text-xs">
        <p>Powered by Gemini 2.5 Flash</p>
      </footer>
    </div>
  );
};

export default App;