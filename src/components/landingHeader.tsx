import { createClient } from "@/utils/supabase/server";
import Link from "next/link";

export default async function Header() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    return (

        <header className="flex justify-between items-center bg-gradient-to-r from-blue-400 to-blue-800 text-white px-6 h-20 shadow-lg">


            <div className="flex items-center h-full">
                <Link href={user ? "/dashboard" : "/"} className="flex items-center h-full">
                    <img

                        className="h-12 w-auto object-contain"
                        src="/logo.png"
                        alt="Person using AI software on laptop"
                    />
                </Link>
            </div>

            <nav className="flex items-center">
                <ul className="flex justify-between space-x-6 text-base font-medium">
                    <li>
                        <Link href={user ? "/dashboard" : "/"} className="hover:text-blue-200 transition duration-150">
                            Home
                        </Link>
                    </li>

                    {user ? (
                        <>
                            <li>
                                <Link href="/profile" className="hover:text-blue-200 transition duration-150">
                                    Profile
                                </Link>
                            </li>
                            <li>

                                <Link href="/auth/logout" className="hover:text-blue-200 transition duration-150">
                                    Logout
                                </Link>
                            </li>
                        </>
                    ) : (
                        <>
                            <li>
                                <Link href="/login" className="hover:text-blue-200 transition duration-150">
                                    Login
                                </Link>
                            </li>
                            <li>

                                <Link
                                    href="/register"
                                    className="px-3 py-1 bg-blue-600 rounded-lg hover:bg-blue-500 transition duration-150"
                                >
                                    Register
                                </Link>
                            </li>
                        </>
                    )}
                </ul>
            </nav>
        </header>
    );
}
