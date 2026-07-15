export default function WordTile({ word, selected, hinted, shake, onClick }) {
  const long = word.length >= 6;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        relative flex min-h-[64px] select-none items-center justify-center rounded-xl
        border p-2 text-center font-bold transition-all duration-150 ease-out
        active:scale-95 sm:min-h-[84px]
        ${long ? 'text-sm sm:text-base' : 'text-base sm:text-lg'}
        ${shake ? 'animate-shake' : ''}
        ${
          selected
            ? 'scale-[1.03] border-stone-900 bg-stone-900 text-white shadow-lg dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
            : 'border-stone-200 bg-white text-stone-800 hover:border-stone-400 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:border-stone-500 dark:hover:bg-stone-700'
        }
        ${hinted ? 'ring-4 ring-fuchsia-400 ring-offset-2 dark:ring-offset-stone-900 animate-pulse' : ''}
      `}
    >
      {word}
    </button>
  );
}
