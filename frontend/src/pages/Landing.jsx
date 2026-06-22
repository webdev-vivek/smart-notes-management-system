import { ArrowRight, CheckCircle2, Heart, Lock, Moon, NotebookPen, Pin, Search, Sparkles, Tags, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const features = [
  { icon: NotebookPen, title: 'Rich notes', text: 'Write with headings, lists, colors, links, images, and code blocks.' },
  { icon: Search, title: 'Fast discovery', text: 'Find notes by title, content, category, or tag without losing context.' },
  { icon: Pin, title: 'Pinned priorities', text: 'Keep important notes at the top of your workspace.' },
  { icon: Heart, title: 'Favorites', text: 'Mark high-value notes and return to them in one click.' },
  { icon: Tags, title: 'Categories and tags', text: 'Group ideas by class, topic, project, or workflow.' },
  { icon: Moon, title: 'Dark mode', text: 'Use a focused light or dark interface with saved preference.' }
];

const notes = [
  { label: 'Pinned', title: 'Database schema review', tag: 'mongodb', color: 'border-l-teal-500' },
  { label: 'Favorite', title: 'JWT auth checklist', tag: 'security', color: 'border-l-rose-500' },
  { label: 'Draft', title: 'React Quill editor plan', tag: 'frontend', color: 'border-l-amber-500' }
];

export default function Landing() {
  const { isAuthenticated } = useAuth();
  const primaryTarget = isAuthenticated ? '/dashboard' : '/register';

  return (
    <main className="min-h-screen bg-white text-slate-950 dark:bg-slate-950 dark:text-white">
      <section className="relative min-h-[92vh] overflow-hidden bg-[url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1800&q=85')] bg-cover bg-center">
        <div className="absolute inset-0 bg-slate-950/70" />
        <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link className="flex items-center gap-3" to="/">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-teal-500 text-sm font-bold text-white">SN</span>
              <span className="font-semibold text-white">Smart Notes</span>
            </Link>
            <div className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
              <a className="hover:text-white" href="#features">Features</a>
              <a className="hover:text-white" href="#workspace">Workspace</a>
              <a className="hover:text-white" href="#security">Security</a>
            </div>
            <div className="flex items-center gap-3">
              <Link className="hidden rounded-md px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 sm:inline-flex" to="/login">Login</Link>
              <Link className="inline-flex items-center gap-2 rounded-md bg-teal-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-400" to={primaryTarget}>
                {isAuthenticated ? 'Dashboard' : 'Get Started'}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </nav>

        <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-7xl items-center px-4 pb-16 pt-28 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-white">
            <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-2 text-sm font-medium backdrop-blur">
              <Sparkles className="h-4 w-4 text-teal-300" />
              Secure notes, smarter organization, cleaner focus
            </div>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Smart Notes Management System</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
              Capture ideas, class notes, project plans, and research in a private workspace with rich editing, categories, tags, favorites, and autosaved drafts.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-400" to={primaryTarget}>
                Start Writing
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link className="inline-flex items-center justify-center rounded-md border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10" to="/login">Login</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="workspace" className="bg-slate-50 py-20 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">Workspace preview</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Everything important stays close to hand.</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
              The dashboard is designed for daily use: quick search, practical filters, stable note cards, and one-click actions for the things you use most.
            </p>
            <div className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-2">
              {['Autosaved editor drafts', 'Protected personal notes', 'Responsive mobile layout', 'Clean profile management'].map((item) => (
                <span className="flex items-center gap-2" key={item}><CheckCircle2 className="h-4 w-4 text-teal-600" /> {item}</span>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">Dashboard</p>
                <h3 className="mt-1 text-xl font-bold">My Notes</h3>
              </div>
              <button className="rounded-md bg-teal-600 px-3 py-2 text-sm font-semibold text-white" type="button">New Note</button>
            </div>
            <div className="grid gap-3 sm:grid-cols-[1fr_140px_120px]">
              <div className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-500 dark:border-slate-700">Search notes...</div>
              <div className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-500 dark:border-slate-700">Category</div>
              <div className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-500 dark:border-slate-700">Latest</div>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {notes.map((note) => (
                <div className={`min-h-48 rounded-lg border border-slate-200 border-l-4 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900 ${note.color}`} key={note.title}>
                  <span className="rounded-md bg-white px-2 py-1 text-xs font-semibold text-slate-600 shadow-sm dark:bg-slate-800 dark:text-slate-300">{note.label}</span>
                  <h4 className="mt-4 text-base font-bold">{note.title}</h4>
                  <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">Organized preview content with quick actions and a clear reading rhythm.</p>
                  <span className="mt-5 inline-flex rounded-md bg-teal-50 px-2 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">#{note.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">Features</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Built for notes that keep growing.</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <div className="rounded-lg border border-slate-200 p-6 dark:border-slate-800" key={title}>
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-md bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="security" className="bg-slate-950 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-300">Security</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Private by default, practical by design.</h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
              Smart Notes uses protected API routes, JWT authentication, bcrypt password hashing, and per-user note ownership so each account only sees its own workspace.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-6">
            <Lock className="h-8 w-8 text-teal-300" />
            <h3 className="mt-5 text-xl font-semibold">Ready for deployment</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">Environment-based configuration keeps MongoDB credentials and JWT secrets out of source control.</p>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-lg border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold">Turn scattered ideas into an organized workspace.</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Create your account and start building your personal note system.</p>
          </div>
          <Link className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700" to={primaryTarget}>
            {isAuthenticated ? 'Open Dashboard' : 'Create Account'}
            <Zap className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
