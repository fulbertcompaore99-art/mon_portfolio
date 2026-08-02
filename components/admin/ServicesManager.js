'use client';

import { useEffect, useState } from 'react';
import * as Icons from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

const empty = { title: '', description: '', order_index: 0, icon: 'CheckCircle2' };

const SUGGESTED_ICONS = [
  'Globe', 'Code2', 'Smartphone', 'Palette', 'FileSpreadsheet', 'ShieldCheck',
  'Download', 'KeyRound', 'DatabaseBackup', 'Cpu', 'Headset', 'Sparkles',
  'GraduationCap', 'CheckCircle2',
];

export default function ServicesManager() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  async function load() {
    const { data } = await supabase.from('services').select('*').order('order_index', { ascending: true });
    setServices(data || []);
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    const payload = { ...form, order_index: Number(form.order_index) || 0 };
    const { error } = editingId
      ? await supabase.from('services').update(payload).eq('id', editingId)
      : await supabase.from('services').insert(payload);

    if (error) {
      setMessage("Erreur : " + error.message);
      return;
    }
    setForm(empty);
    setEditingId(null);
    setMessage('Service enregistré ✓');
    load();
  }

  function startEdit(s) {
    setEditingId(s.id);
    setForm({ ...empty, ...s });
  }

  async function handleDelete(id) {
    if (!confirm('Supprimer ce service ?')) return;
    await supabase.from('services').delete().eq('id', id);
    load();
  }

  const PreviewIcon = Icons[form.icon] || Icons.CheckCircle2;

  return (
    <div className="grid lg:grid-cols-2 gap-10">
      <form onSubmit={handleSubmit} className="space-y-4">
        <h3 className="font-display font-semibold text-lg text-surface-text">{editingId ? 'Modifier le service' : 'Nouveau service'}</h3>
        <input placeholder="Titre" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange" />
        <textarea placeholder="Description" rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange" />

        <div>
          <label className="block text-xs font-medium text-surface-muted mb-1">Icône</label>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-navy flex items-center justify-center shrink-0">
              <PreviewIcon size={18} className="text-brand-orange" />
            </div>
            <input
              list="icon-suggestions"
              placeholder="Nom d'icône (ex: Globe, Code2, ShieldCheck)"
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
              className="flex-1 bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange"
            />
            <datalist id="icon-suggestions">
              {SUGGESTED_ICONS.map((i) => <option key={i} value={i} />)}
            </datalist>
          </div>
          <p className="text-xs text-surface-muted mt-1">
            Voir tous les noms disponibles sur lucide.dev/icons (respectez la casse, ex: ShieldCheck)
          </p>
        </div>

        <input type="number" placeholder="Ordre d'affichage (0, 1, 2…)" value={form.order_index}
          onChange={(e) => setForm({ ...form, order_index: e.target.value })}
          className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange" />
        <div className="flex gap-3">
          <button type="submit" className="font-display font-semibold text-sm bg-brand-orange text-white px-5 py-2.5 rounded-md hover:bg-brand-orangedark transition-colors">
            {editingId ? 'Mettre à jour' : 'Ajouter'}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setForm(empty); }}
              className="font-display font-semibold text-sm border border-surface-line text-surface-muted px-5 py-2.5 rounded-md">
              Annuler
            </button>
          )}
        </div>
        {message && <p className="text-xs text-surface-muted">{message}</p>}
      </form>

      <div className="space-y-3">
        <h3 className="font-display font-semibold text-lg text-surface-text">Services existants</h3>
        {services.length === 0 && <p className="text-surface-muted text-sm">Aucun service.</p>}
        {services.map((s) => {
          const Icon = Icons[s.icon] || Icons.CheckCircle2;
          return (
            <div key={s.id} className="border border-surface-line rounded-md p-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-md bg-brand-navy flex items-center justify-center shrink-0">
                  <Icon size={15} className="text-brand-orange" />
                </div>
                <span className="text-surface-text text-sm truncate">{s.title}</span>
              </div>
              <div className="flex gap-2 text-xs shrink-0">
                <button onClick={() => startEdit(s)} className="text-brand-orange hover:underline">modifier</button>
                <button onClick={() => handleDelete(s.id)} className="text-red-500 hover:underline">supprimer</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
