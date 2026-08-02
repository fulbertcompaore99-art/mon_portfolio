'use client';

import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', content: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    const { error } = await supabase.from('messages').insert({
      name: form.name,
      email: form.email || null,
      phone: form.phone || null,
      content: form.content,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('sent');
    setForm({ name: '', email: '', phone: '', content: '' });
  }

  if (status === 'sent') {
    return (
      <div className="border border-surface-line rounded-xl p-8 bg-surface-panel text-center">
        <p className="font-display font-semibold text-lg text-surface-text mb-2">Message envoyé ✓</p>
        <p className="text-surface-muted text-sm">
          Merci, votre message a bien été reçu. Vous serez recontacté(e) rapidement.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-4 text-sm font-display font-semibold text-brand-orange hover:underline underline-offset-4"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-surface-line rounded-xl p-6 sm:p-8 bg-surface-panel space-y-4">
      <div>
        <label className="block text-xs font-medium text-surface-muted mb-1">Nom *</label>
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full bg-surface-bg border border-surface-line rounded-md px-3 py-2.5 text-surface-text focus:outline-none focus:border-brand-orange"
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-surface-muted mb-1">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-surface-bg border border-surface-line rounded-md px-3 py-2.5 text-surface-text focus:outline-none focus:border-brand-orange"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-surface-muted mb-1">Téléphone</label>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full bg-surface-bg border border-surface-line rounded-md px-3 py-2.5 text-surface-text focus:outline-none focus:border-brand-orange"
          />
        </div>
      </div>
      <p className="text-xs text-surface-muted -mt-2">Renseignez au moins un email ou un téléphone pour être recontacté(e).</p>
      <div>
        <label className="block text-xs font-medium text-surface-muted mb-1">Message *</label>
        <textarea
          required
          rows={5}
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          className="w-full bg-surface-bg border border-surface-line rounded-md px-3 py-2.5 text-surface-text focus:outline-none focus:border-brand-orange"
        />
      </div>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full font-display font-semibold text-sm bg-brand-orange text-white px-6 py-3.5 rounded-lg hover:bg-brand-orangedark transition-colors disabled:opacity-50"
      >
        {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
      </button>
      {status === 'error' && (
        <p className="text-sm text-red-500">Une erreur est survenue, réessayez dans un instant.</p>
      )}
    </form>
  );
}
