import { NotebookPen } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EmptyState({ title, message, actionLabel, actionTo }) {
  return (
    <div className="panel flex min-h-72 flex-col items-center justify-center rounded-lg p-8 text-center">
      <NotebookPen className="mb-4 h-12 w-12 text-teal-600" />
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">{message}</p>
      {actionLabel && actionTo ? (
        <Link className="btn-primary mt-6" to={actionTo}>
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
