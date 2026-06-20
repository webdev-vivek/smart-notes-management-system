export default function Loader({ label = 'Loading', fullScreen = false }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${fullScreen ? 'min-h-screen' : 'py-12'}`}>
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-teal-600" />
      <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{label}</span>
    </div>
  );
}
