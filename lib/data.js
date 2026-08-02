import { supabase } from './supabaseClient';

export async function getProfile() {
  const { data } = await supabase.from('profile').select('*').limit(1).single();
  return data;
}

export async function getProjects() {
  const { data } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });
  return data || [];
}

export async function getProjectBySlug(slug) {
  const { data } = await supabase.from('projects').select('*').eq('slug', slug).single();
  return data;
}

export async function getServices() {
  const { data } = await supabase
    .from('services')
    .select('*')
    .order('order_index', { ascending: true });
  return data || [];
}

export async function getPosts() {
  const { data } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false });
  return data || [];
}

export async function getPostBySlug(slug) {
  const { data } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single();
  return data;
}

export function formatDate(dateString) {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
