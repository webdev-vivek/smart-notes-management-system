import { Edit3, Eye, Heart, Pin, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDate, stripHtml } from '../utils/content.js';

export default function NoteCard({ note, onDelete, onToggle }) {
  return (
    <article className="panel flex min-h-64 flex-col rounded-lg p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap gap-2">
            {note.isPinned ? <span className="rounded-md bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">Pinned</span> : null}
            {note.isFavorite ? <span className="rounded-md bg-rose-100 px-2 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">Favorite</span> : null}
          </div>
          <h3 className="line-clamp-2 text-lg font-semibold">{note.title}</h3>
          <p className="mt-1 text-xs text-slate-500">{formatDate(note.createdAt)}</p>
        </div>
        <div className="flex gap-1">
          <button aria-label="Pin note" className="rounded-md p-2 hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => onToggle(note, { isPinned: !note.isPinned })} type="button">
            <Pin className={`h-4 w-4 ${note.isPinned ? 'fill-amber-400 text-amber-500' : ''}`} />
          </button>
          <button aria-label="Favorite note" className="rounded-md p-2 hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => onToggle(note, { isFavorite: !note.isFavorite })} type="button">
            <Heart className={`h-4 w-4 ${note.isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>
      </div>

      <p className="mt-4 line-clamp-4 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{stripHtml(note.content) || 'No content yet.'}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">{note.category || 'General'}</span>
        {note.tags?.slice(0, 3).map((tag) => (
          <span className="rounded-md bg-teal-50 px-2 py-1 text-xs font-medium text-teal-700 dark:bg-teal-500/10 dark:text-teal-300" key={tag}>#{tag}</span>
        ))}
      </div>
      <div className="mt-5 flex justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
        <div className="flex gap-1">
          <Link aria-label="View note" className="rounded-md p-2 hover:bg-slate-100 dark:hover:bg-slate-800" to={`/notes/${note._id}`}>
            <Eye className="h-4 w-4" />
          </Link>
          <Link aria-label="Edit note" className="rounded-md p-2 hover:bg-slate-100 dark:hover:bg-slate-800" to={`/notes/${note._id}/edit`}>
            <Edit3 className="h-4 w-4" />
          </Link>
        </div>
        <button aria-label="Delete note" className="rounded-md p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30" onClick={() => onDelete(note)} type="button">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
