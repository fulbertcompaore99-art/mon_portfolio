'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { uploadImage } from '../../lib/uploadImage';

const empty = { slug: '', title: '', excerpt: '', content: '', tags: '', published: true, cover_image: '' };

function slugify(str) {
  return str.toLowerCase().trim()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function PostsManager() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [uploadingInline, setUploadingInline] = useState(false);
  const [lastInlineUrl, setLastInlineUrl] = useState('');

  async function load() {
    const { data } = await supabase.from('posts').select('*').order('created_at', { ascending: false });
    setPosts(data || []);
  }

  useEffect(() => { load(); }, []);

  async function handleCoverChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessage('Envoi de l\u2019image de couverture…');
    try {
      const url = await uploadImage(file);
      setForm((f) => ({ ...f, cover_image: url }));
      setMessage('');
    } catch {
      setMessage("Erreur lors de l'envoi de l'image.");
    }
  }

  async function handleInlineImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingInline(true);
    try {
      const url = await uploadImage(file);
      const snippet = `\n![Description de l'image](${url})\n`;
      setForm((f) => ({ ...f, content: f.content + snippet }));
      setLastInlineUrl(url);
    } catch {
      setMessage("Erreur lors de l'envoi de l'image.");
    } finally {
      setUploadingInline(false);
      e.target.value = '';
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
      ? await supabase.from('posts').update(payload).eq('id', editingId)
      : await supabase.from('posts').insert(payload);

    if (error) {
      setMessage("Erreur : " + error.message);
      return;
    }
    setForm(empty);
    setEditingId(null);
    setMessage('Article enregistré ✓');
    load();
  }

  function startEdit(p) {
    setEditingId(p.id);
    setForm({ ...empty, ...p, tags: (p.tags || []).join(', ') });
  }

  async function handleDelete(id) {
    if (!confirm('Supprimer cet article ?')) return;
    await supabase.from('posts').delete().eq('id', id);
    load();
  }

  return (
    <div className="grid lg:grid-cols-2 gap-10">
      <form onSubmit={handleSubmit} className="space-y-4">
        <h3 className="font-display font-semibold text-lg text-surface-text">{editingId ? "Modifier l'article" : 'Nouvel article'}</h3>
        <input placeholder="Titre" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange" />
        <textarea placeholder="Extrait (résumé court)" rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange" />

        <div>
          <label className="block text-xs font-medium text-surface-muted mb-1">Image de couverture</label>
          <input type="file" accept="image/*" onChange={handleCoverChange} className="text-xs text-surface-muted" />
          {form.cover_image && (
            <img src={form.cover_image} alt="" className="w-full max-w-xs rounded-md mt-2 border border-surface-line" />
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-surface-muted mb-1">
            Contenu (Markdown : ## titres, **gras**, listes...)
          </label>
          <textarea rows={10} value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text text-sm focus:outline-none focus:border-brand-orange" />
        </div>

        <div className="border border-dashed border-surface-line rounded-md p-3">
          <label className="block text-xs font-medium text-surface-muted mb-1">
            Insérer une image dans le texte
          </label>
          <input type="file" accept="image/*" onChange={handleInlineImageUpload} disabled={uploadingInline} className="text-xs text-surface-muted" />
          <p className="text-xs text-surface-muted mt-1">
            {uploadingInline
              ? 'Envoi en cours…'
              : "L'image est envoyée et une ligne ![Description](lien) est ajoutée automatiquement à la fin du contenu ci-dessus. Modifiez la description entre crochets si besoin, et déplacez la ligne où vous voulez dans le texte."}
          </p>
        </div>

        <input placeholder="Tags séparés par des virgules" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })}
          className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange" />
        <label className="flex items-center gap-2 text-xs text-surface-muted">
          <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
          Publié (visible sur le site)
        </label>
        <div className="flex gap-3">
          <button type="submit" className="text-sm bg-brand-orange text-white px-5 py-2.5 rounded-lg hover:bg-brand-orangedark transition-colors font-display font-semibold">
            {editingId ? 'Mettre à jour' : 'Publier'}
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
        <h3 className="font-display font-semibold text-lg text-surface-text">Articles existants</h3>
        {posts.length === 0 && <p className="text-surface-muted text-sm">Aucun article.</p>}
        {posts.map((p) => (
          <div key={p.id} className="border border-surface-line rounded-md p-3 flex items-center justify-between gap-3">
            <span className="text-surface-text text-sm">
              {p.title} {!p.published && <span className="text-red-500 text-xs">(brouillon)</span>}
            </span>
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
