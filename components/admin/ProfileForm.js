'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { uploadImage } from '../../lib/uploadImage';

const empty = {
  full_name: '', role_title: '', intro: '', photo_url: '',
  about_title: '', about_text: '', github_url: '', linkedin_url: '', email: '',
  phone: '', whatsapp: '', location: '',
};

export default function ProfileForm() {
  const [profile, setProfile] = useState(empty);
  const [id, setId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    supabase.from('profile').select('*').limit(1).single().then(({ data }) => {
      if (data) {
        setProfile(data);
        setId(data.id);
      }
    });
  }, []);

  async function handlePhotoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessage('Envoi de la photo…');
    try {
      const url = await uploadImage(file);
      setProfile((p) => ({ ...p, photo_url: url }));
      setMessage('');
    } catch {
      setMessage("Erreur lors de l'envoi de la photo.");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    const { id: _skip, created_at: _skip2, ...payload } = profile;
    const { error } = id
      ? await supabase.from('profile').update(payload).eq('id', id)
      : await supabase.from('profile').insert(payload);
    setSaving(false);
    setMessage(error ? "Erreur lors de l'enregistrement." : 'Profil enregistré ✓');
  }

  const field = (key, label, textarea = false) => (
    <div>
      <label className="block text-xs text-surface-muted mb-1">{label}</label>
      {textarea ? (
        <textarea
          rows={3}
          value={profile[key] || ''}
          onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
          className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange"
        />
      ) : (
        <input
          value={profile[key] || ''}
          onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
          className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange"
        />
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      {field('full_name', 'Nom complet')}
      {field('role_title', 'Titre / rôle (ex: Développeur Full-Stack & Ingénieur Réseaux)')}
      {field('intro', 'Introduction (hero)', true)}
      <div>
        <label className="block text-xs text-surface-muted mb-1">Photo de profil</label>
        <input type="file" accept="image/*" onChange={handlePhotoChange} className="text-xs text-surface-muted" />
        {profile.photo_url && (
          <img src={profile.photo_url} alt="" className="w-20 h-20 rounded-full object-cover mt-2 border border-surface-line" />
        )}
      </div>
      {field('about_title', 'Titre section À propos')}
      {field('about_text', 'Texte section À propos', true)}
      {field('email', 'Email de contact')}
      {field('phone', 'Téléphone')}
      {field('whatsapp', 'WhatsApp (numéro)')}
      {field('location', 'Localisation (ex: Ouagadougou, Burkina Faso)')}
      {field('github_url', 'Lien GitHub')}
      {field('linkedin_url', 'Lien LinkedIn')}
      <button
        type="submit"
        disabled={saving}
        className="text-sm bg-brand-orange text-white px-5 py-2.5 rounded-lg hover:bg-brand-orangedark transition-colors font-display font-semibold disabled:opacity-50"
      >
        {saving ? 'Enregistrement…' : 'Enregistrer'}
      </button>
      {message && <p className="text-xs text-surface-muted">{message}</p>}
    </form>
  );
}
