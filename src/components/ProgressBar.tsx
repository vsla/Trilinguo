interface ProgressBarProps {
  current: number;
  total: number;
  onClose: () => void;
}

export function ProgressBar({ current, total, onClose }: ProgressBarProps) {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-100">
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-gray-600 text-xl p-1 rounded-lg transition-colors"
        title="Sair da lição"
        aria-label="Sair da lição"
      >
        ✕
      </button>
      <div className="flex-1 bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className="h-full bg-duo-green rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-sm font-bold text-duo-green min-w-[3rem] text-right">
        {current}/{total}
      </span>
    </div>
  );
}
