'use client';

import { useEffect, useState } from 'react';
import { Mail, Phone, MessageCircle, Trash2, MailOpen } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

export default function MessagesManager() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from('messages').select('*').order('created_at', { ascending: false });
    setMessages(data || []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function markAsRead(id) {
    await supabase.from('messages').update({ is_read: true }).eq('id', id);
    load();
  }

  async function handleDelete(id) {
    if (!confirm('Supprimer ce message ?')) return;
    await supabase.from('messages').delete().eq('id', id);
    load();
  }

  if (loading) {
    return <p className="text-surface-muted text-sm">Chargement…</p>;
  }

  if (messages.length === 0) {
    return <p className="text-surface-muted text-sm">Aucun message reçu pour le moment.</p>;
  }

  return (
    <div className="space-y-4 max-w-2xl">
      {messages.map((m) => (
        <div
          key={m.id}
          className={`border rounded-xl p-5 bg-surface-panel ${m.is_read ? 'border-surface-line' : 'border-brand-orange/50 shadow-sm'}`}
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <p className="font-display font-semibold text-surface-text">
                {m.name} {!m.is_read && <span className="ml-2 text-[10px] uppercase font-semibold text-white bg-brand-orange px-2 py-0.5 rounded-full">Nouveau</span>}
              </p>
              <p className="text-xs text-surface-muted mt-1">
                {new Date(m.created_at).toLocaleString('fr-FR')}
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              {!m.is_read && (
                <button onClick={() => markAsRead(m.id)} title="Marquer comme lu" className="text-surface-muted hover:text-brand-orange transition-colors">
                  <MailOpen size={16} />
                </button>
              )}
              <button onClick={() => handleDelete(m.id)} title="Supprimer" className="text-surface-muted hover:text-red-500 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          <p className="text-surface-text text-sm leading-relaxed mb-4 whitespace-pre-line">{m.content}</p>

          <div className="flex flex-wrap gap-4 text-xs">
            {m.email && (
              <a href={`mailto:${m.email}`} className="flex items-center gap-1.5 text-brand-orange hover:underline">
                <Mail size={13} /> {m.email}
              </a>
            )}
            {m.phone && (
              <>
                <a href={`tel:${m.phone}`} className="flex items-center gap-1.5 text-brand-orange hover:underline">
                  <Phone size={13} /> {m.phone}
                </a>
                <a
                  href={`https://wa.me/${m.phone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-brand-orange hover:underline"
                >
                  <MessageCircle size={13} /> WhatsApp
                </a>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
