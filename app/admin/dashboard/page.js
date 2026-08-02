'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { supabase } from '../../../lib/supabaseClient';
import AdminGuard from '../../../components/admin/AdminGuard';
import ProfileForm from '../../../components/admin/ProfileForm';
import ProjectsManager from '../../../components/admin/ProjectsManager';
import ServicesManager from '../../../components/admin/ServicesManager';
import PostsManager from '../../../components/admin/PostsManager';
import MessagesManager from '../../../components/admin/MessagesManager';

const TABS = [
  { id: 'messages', label: 'Messages' },
  { id: 'profile', label: 'Profil' },
  { id: 'projects', label: 'Projets' },
  { id: 'services', label: 'Services' },
  { id: 'posts', label: 'Articles' },
];

export default function DashboardPage() {
  const router = useRouter();
  const [tab, setTab] = useState('messages');
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    supabase.from('messages').select('id', { count: 'exact', head: true }).eq('is_read', false)
      .then(({ count }) => setUnreadCount(count || 0));
  }, [tab]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push('/admin');
  }

  return (
    <AdminGuard>
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-brand-orange font-display font-semibold text-sm tracking-wide uppercase mb-2">Admin</p>
            <h1 className="font-display text-3xl font-bold text-surface-text">Tableau de bord</h1>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-surface-muted hover:text-red-500 transition-colors">
            <LogOut size={16} /> Se déconnecter
          </button>
        </div>

        <div className="flex gap-2 border-b border-surface-line mb-10 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative font-display font-semibold text-sm px-4 py-3 border-b-2 -mb-px whitespace-nowrap transition-colors ${
                tab === t.id ? 'border-brand-orange text-brand-orange' : 'border-transparent text-surface-muted hover:text-surface-text'
              }`}
            >
              {t.label}
              {t.id === 'messages' && unreadCount > 0 && (
                <span className="ml-2 inline-flex items-center justify-center text-[10px] font-bold text-white bg-brand-orange rounded-full w-4 h-4">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {tab === 'messages' && <MessagesManager />}
        {tab === 'profile' && <ProfileForm />}
        {tab === 'projects' && <ProjectsManager />}
        {tab === 'services' && <ServicesManager />}
        {tab === 'posts' && <PostsManager />}
      </div>
    </AdminGuard>
  );
}
