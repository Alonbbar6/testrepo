import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Si el usuario está autenticado, redirigir al perfil
  if (user) {
    redirect("/profile");
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-8">Welcome to LMS</h1>
      <p className="text-xl mb-8 text-center max-w-2xl">
        Your comprehensive learning management system
      </p>
      <div className="flex gap-4">
        <Link
          href="/login"
          className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
        >
          Login
        </Link>
        <Link
          href="/signup"
          className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
}
