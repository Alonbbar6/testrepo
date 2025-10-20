import { redirect } from "next/navigation";

import { createClient } from "@/utils/supabase/server";

export default async function ProfilePage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getUser();
  if (error || !data?.user) {
    redirect("/login");
  }

  return <p>Welcome {data.user.user_metadata.display_name || 'there'}</p>;
}
