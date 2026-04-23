import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';

interface AudioButtonProps {
  text: string;
  lang?: string;
  rate?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function AudioButton({ text, lang = 'it-IT', rate = 0.8, size = 'md', className = '' }: AudioButtonProps) {
  const { speak, isSpeaking } = useSpeechSynthesis(lang, rate);

  const sizeClasses = {
    sm: 'w-10 h-10 text-xl',
    md: 'w-14 h-14 text-2xl',
    lg: 'w-20 h-20 text-4xl',
  };

  return (
    <button
      onClick={() => speak(text, lang, rate)}
      className={`${sizeClasses[size]} flex items-center justify-center rounded-full bg-duo-blue text-white shadow-md active:scale-95 transition-transform ${isSpeaking ? 'animate-pulse' : ''} ${className}`}
      title="Ouvir pronúncia"
      aria-label="Ouvir pronúncia"
    >
      🔊
    </button>
  );
}
