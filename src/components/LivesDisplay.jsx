import { Heart } from 'lucide-react';

export default function LivesDisplay({ lives, maxLives }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${lives} חיים נותרו מתוך ${maxLives}`}>
      {Array.from({ length: maxLives }, (_, i) => (
        <Heart
          key={i}
          size={20}
          className={
            i < lives
              ? 'fill-rose-500 text-rose-500 transition-transform duration-300'
              : 'scale-90 fill-transparent text-stone-300 transition-transform duration-300 dark:text-stone-600'
          }
        />
      ))}
    </div>
  );
}
