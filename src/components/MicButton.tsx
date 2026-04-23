interface MicButtonProps {
  isListening: boolean;
  onStart: () => void;
  onStop: () => void;
  supported: boolean;
  className?: string;
}

export function MicButton({ isListening, onStart, onStop, supported, className = '' }: MicButtonProps) {
  if (!supported) {
    return (
      <div className="text-sm text-gray-400 text-center px-4 py-2 bg-gray-100 rounded-xl">
        Reconhecimento de voz não disponível (use Chrome)
      </div>
    );
  }

  return (
    <button
      onClick={isListening ? onStop : onStart}
      className={`w-20 h-20 flex items-center justify-center rounded-full text-4xl shadow-lg transition-all duration-150 active:scale-95
        ${isListening
          ? 'bg-duo-red text-white animate-pulse scale-110'
          : 'bg-white border-4 border-duo-blue text-duo-blue'
        } ${className}`}
      title={isListening ? 'Parar gravação' : 'Falar em italiano'}
      aria-label={isListening ? 'Parar gravação' : 'Começar a falar'}
    >
      {isListening ? '⏹️' : '🎤'}
    </button>
  );
}
