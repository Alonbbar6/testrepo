import { createClient } from './supabase/server'; 

export async function getAuthUserId(): Promise<string | null> {

  const supabase = await createClient(); 
  

  const { data: { user } } = await supabase.auth.getUser();
  return user ? user.id : null;
}