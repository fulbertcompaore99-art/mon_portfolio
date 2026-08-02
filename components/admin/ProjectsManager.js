'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { uploadImage } from '../../lib/uploadImage';

const empty = { slug: '', title: '', category: '', description: '', image_url: '', tags: '', link_url: '' };

function slugify(str) {
  return str.toLowerCase().trim()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function ProjectsManager() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  async function load() {
    const { data } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
    setProjects(data || []);
  }

  useEffect(() => { load(); }, []);

  async function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessage('Envoi de l’image…');
    try {
      const url = await uploadImage(file);
      setForm((f) => ({ ...f, image_url: url }));
      setMessage('');
    } catch {
      setMessage("Erreur lors de l'envoi de l'image.");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    const payload = {
      ...form,
      slug: form.slug || slugify(form.title),
      tags: form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
    };
    const { error } = editingId
      ? await supabase.from('projects').update(payload).eq('id', editingId)
      : await supabase.from('projects').insert(payload);

    if (error) {
      setMessage("Erreur : " + error.message);
      return;
    }
    setForm(empty);
    setEditingId(null);
    setMessage('Projet enregistré ✓');
    load();
  }

  function startEdit(p) {
    setEditingId(p.id);
    setForm({ ...p, tags: (p.tags || []).join(', ') });
  }

  async function handleDelete(id) {
    if (!confirm('Supprimer ce projet ?')) return;
    await supabase.from('projects').delete().eq('id', id);
    load();
  }

  return (
    <div className="grid lg:grid-cols-2 gap-10">
      <form onSubmit={handleSubmit} className="space-y-4">
        <h3 className="font-display text-lg text-surface-text">{editingId ? 'Modifier le projet' : 'Nouveau projet'}</h3>
        <input placeholder="Titre" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange" />
        <input placeholder="Catégorie (ex: Application web)" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange" />
        <textarea placeholder="Description" rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange" />
        <input placeholder="Tags séparés par des virgules" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })}
          className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange" />
        <input placeholder="Lien vers le projet (optionnel)" value={form.link_url} onChange={(e) => setForm({ ...form, link_url: e.target.value })}
          className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange" />
        <div>
          <label className="block text-xs text-surface-muted mb-1">Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} className="text-xs text-surface-muted" />
          {form.image_url && <img src={form.image_url} alt="" className="w-full max-w-xs rounded-md mt-2 border border-surface-line" />}
        </div>
        <div className="flex gap-3">
          <button type="submit" className="text-sm bg-brand-orange text-white px-5 py-2.5 rounded-lg hover:bg-brand-orangedark transition-colors font-display font-semibold">
            {editingId ? 'Mettre à jour' : 'Ajouter'}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setForm(empty); }}
              className="text-sm border border-surface-line text-surface-muted px-5 py-2.5 rounded-md">
              Annuler
            </button>
          )}
        </div>
        {message && <p className="text-xs text-surface-muted">{message}</p>}
      </form>

      <div className="space-y-3">
        <h3 className="font-display text-lg text-surface-text">Projets existants</h3>
        {projects.length === 0 && <p className="text-surface-muted text-sm ">Aucun projet.</p>}
        {projects.map((p) => (
          <div key={p.id} className="border border-surface-line rounded-md p-3 flex items-center justify-between gap-3">
            <span className="text-surface-text text-sm">{p.title}</span>
            <div className="flex gap-2 text-xs shrink-0">
              <button onClick={() => startEdit(p)} className="text-brand-orange hover:underline">modifier</button>
              <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:underline">supprimer</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
