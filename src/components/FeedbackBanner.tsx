interface FeedbackBannerProps {
  correct: boolean;
  correctAnswer: string;
  nativeText: string;
  onContinue: () => void;
}

export function FeedbackBanner({ correct, correctAnswer, nativeText, onContinue }: FeedbackBannerProps) {
  return (
    <div
      className={`animate-slide-up fixed bottom-0 left-0 right-0 px-6 py-5 pb-8 shadow-2xl
        ${correct ? 'bg-green-50 border-t-4 border-duo-green' : 'bg-red-50 border-t-4 border-duo-red'}`}
    >
      <div className="max-w-lg mx-auto">
        <div className="flex items-start gap-3 mb-4">
          <span className="text-2xl">{correct ? '✅' : '❌'}</span>
          <div>
            <p className={`font-bold text-lg ${correct ? 'text-duo-green-dark' : 'text-duo-red'}`}>
              {correct ? 'Muito bem!' : 'Resposta correta:'}
            </p>
            {!correct && (
              <p className="text-gray-700 font-semibold mt-1">{correctAnswer}</p>
            )}
            <p className="text-gray-500 text-sm mt-1">{nativeText}</p>
          </div>
        </div>
        <button
          onClick={onContinue}
          className={`w-full py-4 rounded-2xl font-bold text-lg text-white transition-all active:scale-95
            ${correct ? 'bg-duo-green border-b-4 border-duo-green-dark' : 'bg-duo-red border-b-4 border-red-700'}`}
        >
          Continuar
        </button>
      </div>
    </div>
  );
}
