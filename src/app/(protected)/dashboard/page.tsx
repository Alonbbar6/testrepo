import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import Layout from "@/components/layout/Layout";

export default async function ProfilePage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getUser();
  if (error || !data?.user) {
    redirect("/login");
  }

  return (
    <Layout>
      <div>
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      </div>
    </Layout>
  );
}
