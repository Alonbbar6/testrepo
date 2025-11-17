"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setMessage("");

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: name },
        },
      });

      if (authError) {
        setError(authError.message);
        setIsLoading(false);
        return;
      }

      // Signup successful - show message
      setMessage("Check your email to continue sign up process");
      setIsLoading(false);

      // Clear form
      setName("");
      setEmail("");
      setPassword("");
    } catch {
      setError("An unexpected error occurred");
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col py-4 rounded-md gap-3"
      >
        <label htmlFor="name">Name:</label>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          required
          disabled={isLoading}
          className="border-2 border-gray-300 p-2 rounded-md text-black disabled:opacity-50"
        />

        <label htmlFor="email">Email:</label>
        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
          disabled={isLoading}
          className="border-2 border-gray-300 p-2 rounded-md text-black disabled:opacity-50"
        />

        <label htmlFor="password">Password:</label>
        <input
          id="password"
          name="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          required
          disabled={isLoading}
          className="border-2 border-gray-300 p-2 rounded-md text-black disabled:opacity-50"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-600 text-white rounded-md py-2 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Creating Account..." : "Create Account"}
        </button>

        <p className="mt-4 text-center">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Login here
          </Link>
        </p>
      </form>

      {/* Mostrar errores */}
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md text-red-700 max-w-md">
          <p className="text-sm font-medium">Error:</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Mostrar mensajes de éxito */}
      {message && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md text-green-700 max-w-md">
          <p className="text-sm">{message}</p>
        </div>
      )}
    </div>
  );
}
