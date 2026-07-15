import { Trophy, SkullIcon, RotateCcw, LayoutGrid, ArrowLeft } from 'lucide-react';
import { COLOR_THEMES } from '../data/boards';

export default function GameEndModal({ status, board, boardNumber, mistakesMade, onRestart, onBackToLevels, onNextLevel, hasNext }) {
  const won = status === 'won';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md animate-fade-in-scale rounded-3xl bg-white p-6 shadow-2xl dark:bg-stone-900 sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div
            className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
              won ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400' : 'bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400'
            }`}
          >
            {won ? <Trophy size={32} /> : <SkullIcon size={32} />}
          </div>

          <h2 className="text-2xl font-extrabold text-stone-900 dark:text-stone-50">
            {won ? 'כל הכבוד! פתרתם את הלוח' : 'נגמרו החיים...'}
          </h2>
          <p className="mt-2 text-stone-500 dark:text-stone-400">
            {won
              ? `סיימתם את לוח ${boardNumber} עם ${mistakesMade} טעויות בלבד.`
              : `הנה הקשרים של לוח ${boardNumber} שלא הספקתם לפתור:`}
          </p>
        </div>

        {!won && (
          <div className="mt-5 flex flex-col gap-2">
            {board.categories.map((category) => {
              const theme = COLOR_THEMES[category.color];
              return (
                <div key={category.id} className={`rounded-xl p-3 text-center ${theme.tile} ${theme.text}`}>
                  <div className="text-sm font-extrabold">{category.name}</div>
                  <div className="text-xs font-medium opacity-80">{category.words.join(' · ')}</div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2">
          {won && hasNext && (
            <button
              type="button"
              onClick={onNextLevel}
              className="flex items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-3 font-bold text-white transition-transform active:scale-95 dark:bg-stone-100 dark:text-stone-900"
            >
              <ArrowLeft size={18} />
              ללוח הבא
            </button>
          )}
          <button
            type="button"
            onClick={onRestart}
            className="flex items-center justify-center gap-2 rounded-xl border border-stone-300 px-4 py-3 font-bold text-stone-700 transition-transform active:scale-95 dark:border-stone-600 dark:text-stone-200"
          >
            <RotateCcw size={18} />
            שחקו שוב באותו לוח
          </button>
          <button
            type="button"
            onClick={onBackToLevels}
            className="flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold text-stone-500 transition-colors hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-100"
          >
            <LayoutGrid size={18} />
            חזרה לבחירת רמה
          </button>
        </div>
      </div>
    </div>
  );
}
