import { useState, useCallback, useEffect, useRef } from 'react';
import { selectVoice } from '../utils/voiceSelector';

interface UseSpeechSynthesisReturn {
  speak: (text: string, lang?: string, rate?: number) => void;
  cancel: () => void;
  isSpeaking: boolean;
  supported: boolean;
}

export function useSpeechSynthesis(defaultLang = 'it-IT', defaultRate = 0.8): UseSpeechSynthesisReturn {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const voiceCache = useRef<Map<string, SpeechSynthesisVoice | null>>(new Map());

  useEffect(() => {
    return () => {
      if (supported) speechSynthesis.cancel();
    };
  }, [supported]);

  const speak = useCallback(
    async (text: string, lang = defaultLang, rate = defaultRate) => {
      if (!supported) return;
      speechSynthesis.cancel();

      let voice = voiceCache.current.get(lang);
      if (voice === undefined) {
        voice = await selectVoice(lang);
        voiceCache.current.set(lang, voice);
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = rate;
      if (voice) utterance.voice = voice;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      speechSynthesis.speak(utterance);
    },
    [supported, defaultLang, defaultRate]
  );

  const cancel = useCallback(() => {
    if (supported) {
      speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [supported]);

  return { speak, cancel, isSpeaking, supported };
}
