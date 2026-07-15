import { useState, useEffect, useRef, useCallback } from 'react';
import { Shuffle, Ban, Lightbulb, Sun, Moon, ArrowRight } from 'lucide-react';
import { BOARDS } from './data/boards';
import WordTile from './components/WordTile';
import SolvedRow from './components/SolvedRow';
import LivesDisplay from './components/LivesDisplay';
import Toast from './components/Toast';
import Confetti from './components/Confetti';
import GameEndModal from './components/GameEndModal';
import LevelSelect from './components/LevelSelect';

const MAX_LIVES = 4;
const MAX_HINTS = 2;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildWordPool(board) {
  return shuffle(board.categories.flatMap((cat) => cat.words.map((word) => ({ word, categoryId: cat.id }))));
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('connections-theme') || 'dark');
  const [completedIds, setCompletedIds] = useState(
    () => new Set(JSON.parse(localStorage.getItem('connections-completed') || '[]')),
  );
  const [screen, setScreen] = useState('levels');
  const [boardIndex, setBoardIndex] = useState(0);

  const [remaining, setRemaining] = useState([]);
  const [solvedOrder, setSolvedOrder] = useState([]);
  const [selected, setSelected] = useState([]);
  const [lives, setLives] = useState(MAX_LIVES);
  const [hintsLeft, setHintsLeft] = useState(MAX_HINTS);
  const [hintBanners, setHintBanners] = useState([]);
  const [hintHighlight, setHintHighlight] = useState([]);
  const [toast, setToast] = useState(null);
  const [shaking, setShaking] = useState(false);
  const [status, setStatus] = useState('playing');

  const timeouts = useRef([]);
  const board = BOARDS[boardIndex];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('connections-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('connections-completed', JSON.stringify([...completedIds]));
  }, [completedIds]);

  useEffect(() => {
    return () => timeouts.current.forEach(clearTimeout);
  }, []);

  const setTimer = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timeouts.current.push(id);
    return id;
  };

  const startBoard = useCallback((index) => {
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
    setBoardIndex(index);
    setRemaining(buildWordPool(BOARDS[index]));
    setSolvedOrder([]);
    setSelected([]);
    setLives(MAX_LIVES);
    setHintsLeft(MAX_HINTS);
    setHintBanners([]);
    setHintHighlight([]);
    setToast(null);
    setShaking(false);
    setStatus('playing');
    setScreen('game');
  }, []);

  const toggleWord = (word) => {
    if (status !== 'playing') return;
    setSelected((prev) => {
      if (prev.includes(word)) return prev.filter((w) => w !== word);
      if (prev.length >= 4) return prev;
      return [...prev, word];
    });
  };

  const deselectAll = () => setSelected([]);
  const shuffleGrid = () => setRemaining((prev) => shuffle(prev));

  const showToast = (msg, ms = 2000) => {
    setToast(msg);
    setTimer(() => setToast(null), ms);
  };

  const triggerShake = () => {
    setShaking(true);
    setTimer(() => setShaking(false), 450);
    if (navigator.vibrate) {
      try {
        navigator.vibrate(120);
      } catch {
        /* vibration not supported on this device */
      }
    }
  };

  const submitGuess = () => {
    if (selected.length !== 4 || status !== 'playing') return;

    const wordEntries = selected.map((w) => remaining.find((r) => r.word === w));
    const counts = {};
    wordEntries.forEach((e) => {
      counts[e.categoryId] = (counts[e.categoryId] || 0) + 1;
    });
    const [topCategoryId, topCount] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];

    if (topCount === 4) {
      const category = board.categories.find((c) => c.id === topCategoryId);
      const willWin = solvedOrder.length + 1 === board.categories.length;

      setSolvedOrder((prev) => [...prev, topCategoryId]);
      setRemaining((prev) => prev.filter((r) => r.categoryId !== topCategoryId));
      setSelected([]);
      setHintBanners((prev) => prev.filter((id) => id !== topCategoryId));

      if (willWin) {
        setTimer(() => {
          setStatus('won');
          setCompletedIds((prev) => new Set(prev).add(board.id));
        }, 500);
      } else {
        showToast(`מצוין! "${category.name}"`, 1600);
      }
    } else {
      triggerShake();
      if (topCount === 3) {
        showToast('כמעט! מילה אחת מפרידה ביניכם לקשר...');
      }
      setTimer(() => setSelected([]), 450);
      setLives((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          setTimer(() => setStatus('lost'), 500);
        }
        return next;
      });
    }
  };

  const useHint = () => {
    if (hintsLeft <= 0 || status !== 'playing') return;
    const unsolved = board.categories.filter((c) => !solvedOrder.includes(c.id));
    if (unsolved.length === 0) return;

    if (hintsLeft === MAX_HINTS) {
      const candidates = unsolved.filter((c) => !hintBanners.includes(c.id));
      const pool = candidates.length > 0 ? candidates : unsolved;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      setHintBanners((prev) => [...prev, pick.id]);
    } else {
      const pick = unsolved[Math.floor(Math.random() * unsolved.length)];
      const availableWords = remaining.filter((r) => r.categoryId === pick.id).map((r) => r.word);
      const two = shuffle(availableWords).slice(0, 2);
      setHintHighlight(two);
      setTimer(() => setHintHighlight([]), 4000);
    }
    setHintsLeft((prev) => prev - 1);
  };

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  if (screen === 'levels') {
    return (
      <div dir="rtl" className="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-50">
        <div className="flex justify-end px-4 pt-4">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
        <LevelSelect boards={BOARDS} completedIds={completedIds} onSelect={startBoard} />
      </div>
    );
  }

  const revealedBanners = hintBanners
    .map((id) => board.categories.find((c) => c.id === id))
    .filter(Boolean);

  return (
    <div dir="rtl" className="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-50">
      {status === 'won' && <Confetti />}
      <Toast message={toast} />

      <div className="mx-auto flex min-h-screen w-full max-w-xl flex-col px-4 py-5 sm:py-8">
        <header className="mb-5 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setScreen('levels')}
            className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold text-stone-500 transition-colors hover:bg-stone-200/60 hover:text-stone-800 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          >
            <ArrowRight size={16} />
            רמות
          </button>
          <div className="text-center">
            <div className="text-xs font-bold uppercase tracking-wide text-stone-400 dark:text-stone-500">
              לוח {boardIndex + 1}
            </div>
            <div className="font-extrabold">{board.title}</div>
          </div>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </header>

        <div className="mb-4 flex items-center justify-between">
          <LivesDisplay lives={lives} maxLives={MAX_LIVES} />
          <p className="text-sm text-stone-500 dark:text-stone-400">
            מצאו ארבע קבוצות של ארבע מילים בעלות קשר משותף
          </p>
        </div>

        {revealedBanners.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {revealedBanners.map((c) => (
              <span
                key={c.id}
                className="rounded-full border border-fuchsia-300 bg-fuchsia-50 px-3 py-1 text-xs font-semibold text-fuchsia-700 dark:border-fuchsia-800 dark:bg-fuchsia-950/40 dark:text-fuchsia-300"
              >
                רמז: {c.name}
              </span>
            ))}
          </div>
        )}

        <div className={`grid grid-cols-4 gap-2 sm:gap-3 ${shaking ? 'animate-shake' : ''}`}>
          {solvedOrder.map((categoryId) => (
            <SolvedRow key={categoryId} category={board.categories.find((c) => c.id === categoryId)} />
          ))}
          {remaining.map((entry) => (
            <WordTile
              key={entry.word}
              word={entry.word}
              selected={selected.includes(entry.word)}
              hinted={hintHighlight.includes(entry.word)}
              onClick={() => toggleWord(entry.word)}
            />
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={shuffleGrid}
              className="flex items-center gap-1.5 rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-100 active:scale-95 dark:border-stone-600 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              <Shuffle size={16} />
              ערבוב
            </button>
            <button
              type="button"
              onClick={deselectAll}
              disabled={selected.length === 0}
              className="flex items-center gap-1.5 rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:border-stone-600 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              <Ban size={16} />
              ביטול בחירה
            </button>
            <button
              type="button"
              onClick={useHint}
              disabled={hintsLeft <= 0}
              className="flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700 transition-colors hover:bg-amber-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-300 dark:hover:bg-amber-950/50"
            >
              <Lightbulb size={16} />
              רמז ({hintsLeft})
            </button>
          </div>

          <button
            type="button"
            onClick={submitGuess}
            disabled={selected.length !== 4}
            className="w-full rounded-2xl bg-stone-900 py-3.5 text-base font-extrabold text-white transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-30 dark:bg-stone-100 dark:text-stone-900"
          >
            בדיקה
          </button>
        </div>
      </div>

      {(status === 'won' || status === 'lost') && (
        <GameEndModal
          status={status}
          board={board}
          mistakesMade={MAX_LIVES - lives}
          onRestart={() => startBoard(boardIndex)}
          onBackToLevels={() => setScreen('levels')}
          onNextLevel={() => startBoard(boardIndex + 1)}
          hasNext={boardIndex + 1 < BOARDS.length}
        />
      )}
    </div>
  );
}

function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="החלף מצב תצוגה"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-stone-600 transition-colors hover:bg-stone-100 dark:border-stone-600 dark:text-stone-300 dark:hover:bg-stone-800"
    >
      {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
