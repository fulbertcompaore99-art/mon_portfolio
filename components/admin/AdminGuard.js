'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../lib/supabaseClient';

export default function AdminGuard({ children }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace('/admin');
      } else {
        setChecking(false);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) router.replace('/admin');
    });
    return () => listener.subscription.unsubscribe();
  }, [router]);

  if (checking) {
    return <div className="max-w-5xl mx-auto px-6 py-16 text-surface-muted text-sm">Vérification…</div>;
  }

  return children;
}
