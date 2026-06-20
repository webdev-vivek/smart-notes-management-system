import { useState } from 'react';
import toast from 'react-hot-toast';
import { Camera, Save } from 'lucide-react';
import api, { assetUrl } from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const [form, setForm] = useState({ username: user?.username || '', email: user?.email || '', currentPassword: '', newPassword: '' });
  const [avatar, setAvatar] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => value && payload.append(key, value));
    if (avatar) payload.append('avatar', avatar);

    try {
      const { data } = await api.put('/user/profile', payload, { headers: { 'Content-Type': 'multipart/form-data' } });
      refreshUser(data);
      setForm((current) => ({ ...current, currentPassword: '', newPassword: '' }));
      setAvatar(null);
      toast.success('Profile updated');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Profile update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Update your account details, password, and profile photo.</p>
      </div>
      <form className="panel space-y-6 rounded-lg p-6" onSubmit={submit}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <img
            alt={user?.username}
            className="h-20 w-20 rounded-full bg-slate-200 object-cover"
            src={avatar ? URL.createObjectURL(avatar) : user?.avatar ? assetUrl(user.avatar) : `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.username || 'User')}&background=0d9488&color=fff`}
          />
          <label className="btn-secondary w-fit cursor-pointer">
            <Camera className="h-4 w-4" /> Upload Photo
            <input accept="image/*" className="hidden" type="file" onChange={(e) => setAvatar(e.target.files?.[0] || null)} />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <input className="input" placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
          <input className="input" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="input" placeholder="Current password" type="password" value={form.currentPassword} onChange={(e) => setForm({ ...form, currentPassword: e.target.value })} />
          <input className="input" placeholder="New password" type="password" value={form.newPassword} onChange={(e) => setForm({ ...form, newPassword: e.target.value })} />
        </div>

        <button className="btn-primary" disabled={loading} type="submit"><Save className="h-4 w-4" /> {loading ? 'Saving...' : 'Save Changes'}</button>
      </form>
    </section>
  );
}
