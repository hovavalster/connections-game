export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4">
      <div className="animate-fade-in rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xl dark:bg-stone-100 dark:text-stone-900">
        {message}
      </div>
    </div>
  );
}
