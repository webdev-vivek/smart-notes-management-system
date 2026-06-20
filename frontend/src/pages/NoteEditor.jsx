import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Save } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios.js';
import RichTextEditor from '../components/RichTextEditor.jsx';
import Loader from '../components/ui/Loader.jsx';
import { parseTags } from '../utils/content.js';

const emptyForm = { title: '', content: '', category: 'General', tags: '', isPinned: false, isFavorite: false };

export default function NoteEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const draftKey = isEdit ? `smartnotes_draft_${id}` : 'smartnotes_draft_new';
  const [form, setForm] = useState(() => JSON.parse(localStorage.getItem(draftKey) || 'null') || emptyForm);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [draftSavedAt, setDraftSavedAt] = useState(null);

  useEffect(() => {
    api.get('/categories').then(({ data }) => setCategories(data)).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    const load = async () => {
      try {
        const { data } = await api.get(`/notes/${id}`);
        const draft = JSON.parse(localStorage.getItem(draftKey) || 'null');
        if (!draft) setForm({ ...data, tags: data.tags?.join(', ') || '' });
      } catch (error) {
        toast.error(error.response?.data?.message || 'Note not found');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem(draftKey, JSON.stringify(form));
      setDraftSavedAt(new Date());
    }, 700);
    return () => clearTimeout(timer);
  }, [form, draftKey]);

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    const payload = { ...form, tags: parseTags(form.tags) };
    try {
      const { data } = isEdit ? await api.put(`/notes/${id}`, payload) : await api.post('/notes', payload);
      localStorage.removeItem(draftKey);
      toast.success(isEdit ? 'Note updated' : 'Note created');
      navigate(`/notes/${data._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader label="Opening note" />;

  return (
    <section>
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">{isEdit ? 'Edit Note' : 'Create Note'}</h1>
          <p className="mt-1 text-sm text-slate-500">{draftSavedAt ? `Draft saved at ${draftSavedAt.toLocaleTimeString()}` : 'Auto-save is active'}</p>
        </div>
        <button className="btn-primary" disabled={saving} form="note-form" type="submit"><Save className="h-4 w-4" /> {saving ? 'Saving...' : 'Save Note'}</button>
      </div>

      <form className="panel space-y-5 rounded-lg p-5" id="note-form" onSubmit={submit}>
        <input className="input text-lg font-semibold" placeholder="Note title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <div className="grid gap-4 md:grid-cols-3">
          <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option>General</option>
            {categories.map((category) => <option key={category._id}>{category.name}</option>)}
          </select>
          <input className="input md:col-span-2" placeholder="Tags separated by commas" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
        </div>
        <div className="flex flex-wrap gap-4">
          <label className="flex items-center gap-2 text-sm"><input checked={form.isPinned} type="checkbox" onChange={(e) => setForm({ ...form, isPinned: e.target.checked })} /> Pinned</label>
          <label className="flex items-center gap-2 text-sm"><input checked={form.isFavorite} type="checkbox" onChange={(e) => setForm({ ...form, isFavorite: e.target.checked })} /> Favorite</label>
        </div>
        <RichTextEditor value={form.content} onChange={(content) => setForm({ ...form, content })} />
      </form>
    </section>
  );
}
