import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import api from '../api/axios.js';
import NoteCard from '../components/NoteCard.jsx';
import Loader from '../components/ui/Loader.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import ConfirmModal from '../components/ui/ConfirmModal.jsx';

export default function Dashboard({ favoriteOnly = false }) {
  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({ q: '', category: 'All', sort: 'latest', tag: '' });
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [newCategory, setNewCategory] = useState('');

  const params = useMemo(() => ({ ...filters, favorite: favoriteOnly ? 'true' : undefined }), [filters, favoriteOnly]);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/notes', { params });
      setNotes(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not load notes');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    const { data } = await api.get('/categories');
    setCategories(data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const timer = setTimeout(fetchNotes, 250);
    return () => clearTimeout(timer);
  }, [params]);

  const removeNote = async () => {
    try {
      await api.delete(`/notes/${deleteTarget._id}`);
      setNotes((current) => current.filter((note) => note._id !== deleteTarget._id));
      toast.success('Note deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed');
    } finally {
      setDeleteTarget(null);
    }
  };

  const toggleNote = async (note, patch) => {
    try {
      const { data } = await api.put(`/notes/${note._id}`, { ...note, ...patch });
      setNotes((current) => current.map((item) => (item._id === data._id ? data : item)));
    } catch {
      toast.error('Could not update note');
    }
  };

  const createCategory = async (event) => {
    event.preventDefault();
    if (!newCategory.trim()) return;
    try {
      const { data } = await api.post('/categories', { name: newCategory.trim() });
      setCategories((current) => [...current, data].sort((a, b) => a.name.localeCompare(b.name)));
      setNewCategory('');
      toast.success('Category created');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Category already exists');
    }
  };

  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">{favoriteOnly ? 'Favorite Notes' : 'Dashboard'}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Search, filter, pin, and edit your personal notes.</p>
        </div>
        <Link className="btn-primary" to="/notes/new"><Plus className="h-4 w-4" /> New Note</Link>
      </div>

      <div className="panel mb-6 grid gap-3 rounded-lg p-4 md:grid-cols-[1fr_180px_180px_180px]">
        <label className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input className="input pl-9" placeholder="Search title or content" value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value })} />
        </label>
        <input className="input" placeholder="Search tag" value={filters.tag} onChange={(e) => setFilters({ ...filters, tag: e.target.value })} />
        <select className="input" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
          <option>All</option>
          {categories.map((category) => <option key={category._id}>{category.name}</option>)}
        </select>
        <select className="input" value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
          <option value="latest">Latest</option>
          <option value="oldest">Oldest</option>
          <option value="alphabetical">Alphabetical</option>
        </select>
      </div>

      <form className="mb-6 flex max-w-xl gap-2" onSubmit={createCategory}>
        <input className="input" placeholder="Create category" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
        <button className="btn-secondary" type="submit">Add</button>
      </form>

      {loading ? <Loader label="Loading notes" /> : notes.length ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {notes.map((note) => <NoteCard key={note._id} note={note} onDelete={setDeleteTarget} onToggle={toggleNote} />)}
        </div>
      ) : (
        <EmptyState title="No notes found" message="Create a note or adjust your filters to find what you need." actionLabel="Create Note" actionTo="/notes/new" />
      )}

      <ConfirmModal open={Boolean(deleteTarget)} title="Delete this note?" message="This action cannot be undone." onCancel={() => setDeleteTarget(null)} onConfirm={removeNote} />
    </section>
  );
}
