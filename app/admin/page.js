'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../lib/supabaseClient';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) router.replace('/admin/dashboard');
    });
  }, [router]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (signInError) {
      setError("Identifiants incorrects ou compte non configuré.");
      return;
    }
    router.push('/admin/dashboard');
  }

  return (
    <div className="max-w-sm mx-auto px-6 py-20">
      <p className="text-xs text-brand-orange tracking-widest mb-4">/ADMIN</p>
      <h1 className="font-display text-2xl text-surface-text mb-8">Connexion</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs text-surface-muted mb-1">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange"
          />
        </div>
        <div>
          <label className="block text-xs text-surface-muted mb-1">Mot de passe</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-surface-panel border border-surface-line rounded-md px-3 py-2 text-surface-text focus:outline-none focus:border-brand-orange"
          />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full text-sm bg-brand-orange text-white px-5 py-3 rounded-lg hover:bg-brand-orangedark transition-colors font-display font-semibold disabled:opacity-50"
        >
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>
      <p className="text-xs text-surface-muted mt-6">
        Le compte admin se crée depuis Supabase → Authentication → Users → Add user.
      </p>
    </div>
  );
}
