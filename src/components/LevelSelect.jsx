import { Check, Link2 } from 'lucide-react';

export default function LevelSelect({ boards, completedIds, onSelect }) {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-12">
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900">
          <Link2 size={28} />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50 sm:text-4xl">
          מה הקשר?
        </h1>
        <p className="mt-2 max-w-md text-stone-500 dark:text-stone-400">
          מצאו את ארבע הקבוצות של ארבע מילים החולקות ביניהן קשר. עשרה לוחות מאתגרים למבוגרים בלבד.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {boards.map((board, i) => {
          const done = completedIds.has(board.id);
          return (
            <button
              key={board.id}
              type="button"
              onClick={() => onSelect(i)}
              className={`
                group relative flex items-center justify-between rounded-2xl border p-4 text-right
                transition-all duration-150 ease-out active:scale-[0.98]
                ${
                  done
                    ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30'
                    : 'border-stone-200 bg-white hover:-translate-y-0.5 hover:border-stone-400 hover:shadow-md dark:border-stone-700 dark:bg-stone-800 dark:hover:border-stone-500'
                }
              `}
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-stone-400 dark:text-stone-500">
                  לוח {i + 1}
                </div>
                <div className="mt-0.5 font-extrabold text-stone-900 dark:text-stone-50">{board.title}</div>
              </div>
              {done && (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <Check size={18} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
