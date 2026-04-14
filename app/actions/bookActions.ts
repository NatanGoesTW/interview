'use server';

import { createSupabaseServerClient } from '../../lib/supabase-server';

export interface Book {
  id: number;
  title: string;
  author: string;
}

export async function getBooks(): Promise<Book[]> {
  const supabaseClient = await createSupabaseServerClient();
  const { data, error } = await supabaseClient
    .from('books')
    .select('*')
    .order('id', { ascending: true });

  if (error) throw new Error(error.message);

  return data as Book[];
}