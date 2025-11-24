export interface TranslationResult {
  id: string;
  original: string;
  classical: string;
  pinyin: string;
  explanation: string;
  timestamp: number;
}

// Extends the Window interface to support Web Speech API
export interface IWindow extends Window {
  SpeechRecognition: any;
  webkitSpeechRecognition: any;
}

export enum AppState {
  IDLE = 'IDLE',
  RECORDING = 'RECORDING',
  PROCESSING = 'PROCESSING',
  ERROR = 'ERROR',
}