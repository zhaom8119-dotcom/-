import React, { useState, useEffect, useRef } from 'react';
import { IWindow } from '../types';

interface InputAreaProps {
  onTranslate: (text: string) => void;
  isProcessing: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onTranslate, isProcessing }) => {
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const win = window as unknown as IWindow;
    const SpeechRecognition = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'zh-CN';
      recognition.interimResults = true;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          transcript += event.results[i][0].transcript;
        }
        setInputText(transcript);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setInputText('');
      recognitionRef.current?.start();
    }
  };

  const handleSubmit = () => {
    if (inputText.trim()) {
      onTranslate(inputText);
      setInputText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 relative z-20">
      <div className="bg-white/80 backdrop-blur-md border-2 border-ink-200 rounded-xl shadow-lg p-4 flex flex-col gap-4 transition-all duration-300 focus-within:border-ink-400 focus-within:shadow-xl">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="请输入或说出您想翻译的话..."
          className="w-full bg-transparent resize-none outline-none text-ink-800 text-lg font-serif placeholder-ink-300 min-h-[80px]"
          disabled={isProcessing}
        />
        
        <div className="flex justify-between items-center border-t border-ink-100 pt-3">
          <button
            onClick={toggleListening}
            disabled={isProcessing || !recognitionRef.current}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
              isListening 
                ? 'bg-seal-600 text-white animate-pulse' 
                : 'text-ink-600 hover:bg-ink-100'
            }`}
          >
            {isListening ? (
              <>
                <span className="w-2 h-2 bg-white rounded-full animate-ping" />
                <span>聆听中...</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                  <line x1="12" y1="19" x2="12" y2="23"/>
                  <line x1="8" y1="23" x2="16" y2="23"/>
                </svg>
                <span>语音输入</span>
              </>
            )}
          </button>

          <button
            onClick={handleSubmit}
            disabled={!inputText.trim() || isProcessing}
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-ink-900 px-6 py-2 font-serif font-medium text-white shadow-md transition duration-300 ease-out hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="absolute inset-0 h-full w-full bg-gradient-to-br from-seal-500 via-seal-600 to-seal-600 opacity-0 transition duration-300 ease-out group-hover:opacity-100"></span>
            <span className="relative flex items-center gap-2">
              {isProcessing ? '翻译中...' : '翻译 / Translate'}
              {!isProcessing && (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12 7-7 7 7"/>
                    <path d="M12 19V5"/>
                </svg>
              )}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};