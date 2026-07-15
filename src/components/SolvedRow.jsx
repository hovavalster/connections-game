import { COLOR_THEMES } from '../data/boards';

export default function SolvedRow({ category }) {
  const theme = COLOR_THEMES[category.color];

  return (
    <div
      className={`
        col-span-4 flex min-h-[64px] w-full animate-pop flex-col items-center justify-center gap-1
        rounded-xl p-3 text-center shadow-sm sm:min-h-[84px]
        ${theme.tile} ${theme.text}
      `}
    >
      <span className="text-sm font-extrabold sm:text-base">{category.name}</span>
      <span className="text-xs font-medium opacity-80 sm:text-sm">{category.words.join(' · ')}</span>
    </div>
  );
}
