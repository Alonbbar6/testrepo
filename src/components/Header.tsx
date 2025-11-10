import { createClient } from "@/utils/supabase/server";
import Link from "next/link";

export default async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="flex justify-between items-center bg-gray-900 text-white px-6 py-4">
      <h1 className="text-2xl font-semibold cursor-pointer">LMS</h1>
      <nav className="mt-2">
        <ul className="flex justify-between space-x-4">
          <li>
            <Link href={user ? "/dashboard" : "/"} className="hover:underline">
              Home
            </Link>
          </li>





          {user ? (
            <>
              <li>
                <Link href="/profile" className="hover:underline">
                  Profile
                </Link>
              </li>
              <li>
                <Link href="/auth/logout" className="hover:underline">
                  Logout
                </Link>
              </li>



            </>
          ) : null}
          {!user ? (
            <>
              <li>
                <Link href="/login" className="hover:underline">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:underline">
                  Register
                </Link>
              </li>
            </>
          ) : null}
        </ul>
      </nav>
    </header>
  );
}
