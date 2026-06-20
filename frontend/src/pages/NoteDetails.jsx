import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Edit3, Heart, Pin } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios.js';
import Loader from '../components/ui/Loader.jsx';
import { formatDate } from '../utils/content.js';

export default function NoteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get(`/notes/${id}`);
        setNote(data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Note not found');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <Loader label="Loading note" />;
  if (!note) return null;

  return (
    <article className="panel rounded-lg p-6">
      <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{note.category}</span>
            {note.isPinned ? <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-500/10 dark:text-amber-300"><Pin className="h-3 w-3" /> Pinned</span> : null}
            {note.isFavorite ? <span className="inline-flex items-center gap-1 rounded-md bg-rose-100 px-2 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"><Heart className="h-3 w-3" /> Favorite</span> : null}
          </div>
          <h1 className="text-3xl font-bold">{note.title}</h1>
          <p className="mt-2 text-sm text-slate-500">Created {formatDate(note.createdAt)} · Updated {formatDate(note.updatedAt)}</p>
        </div>
        <Link className="btn-primary" to={`/notes/${note._id}/edit`}><Edit3 className="h-4 w-4" /> Edit</Link>
      </div>
      <div className="prose max-w-none dark:prose-invert prose-pre:rounded-lg prose-img:rounded-lg" dangerouslySetInnerHTML={{ __html: note.content || '<p>No content.</p>' }} />
      {note.tags?.length ? (
        <div className="mt-8 flex flex-wrap gap-2">
          {note.tags.map((tag) => <span className="rounded-md bg-teal-50 px-2 py-1 text-xs font-medium text-teal-700 dark:bg-teal-500/10 dark:text-teal-300" key={tag}>#{tag}</span>)}
        </div>
      ) : null}
    </article>
  );
}
