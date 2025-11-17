"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailUnconfirmed, setIsEmailUnconfirmed] = useState(false);
  const [isResendingConfirmation, setIsResendingConfirmation] = useState(false);
  const [resendMessage, setResendMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Temporarily bypass authentication - redirect directly to dashboard
    router.push("/dashboard");

    // Uncomment below when you want to enable real authentication
    /*
    setIsLoading(true);
    setError("");
    setIsEmailUnconfirmed(false);
    setResendMessage("");

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.log("Auth error:", error.code);
        setError(error.message);

        if (error.code === "email_not_confirmed") {
          console.log("Email confirmation required detected");
          setIsEmailUnconfirmed(true);
        }

        setIsLoading(false);
        return;
      }

      // Login successful - redirect to dashboard
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("An unexpected error occurred");
      setIsLoading(false);
    }
    */
  };

  const handleResendConfirmation = async () => {
    if (!email) {
      setError("Please enter your email address first");
      return;
    }

    setIsResendingConfirmation(true);
    setResendMessage("");
    setError("");

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: email,
      });

      if (error) {
        setError(error.message);
      } else {
        setResendMessage("Confirmation email sent! Check your inbox.");
        setIsEmailUnconfirmed(false);
      }
    } catch {
      setError("Failed to send confirmation email");
    } finally {
      setIsResendingConfirmation(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col py-4 rounded-md gap-3"
      >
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
          autoComplete="current-password"
          required
          disabled={isLoading}
          className="border-2 border-gray-300 p-2 rounded-md text-black disabled:opacity-50"
        />

        <Link
          href="/password-reset"
          className="text-blue-600 hover:underline text-end py-2"
        >
          Forgot password?
        </Link>

        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-600 text-white rounded-md hover:bg-blue-700 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Logging in..." : "Log in"}
        </button>

        <p className="mt-4 text-center">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-blue-600 hover:underline">
            Sign up here
          </Link>
        </p>
      </form>

      {/* Mostrar mensajes de éxito */}
      {resendMessage && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md text-green-700 max-w-md">
          <p className="text-sm">{resendMessage}</p>
        </div>
      )}

      {/* Mostrar errores */}
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md text-red-700 max-w-md">
          <p className="text-sm font-medium">
            {isEmailUnconfirmed ? "Email Verification Required" : "Error:"}
          </p>
          <p className="text-sm">
            {isEmailUnconfirmed
              ? "Please check your email and click the confirmation link before logging in."
              : error}
          </p>

          {/* Botón para reenviar confirmación si el email no está verificado */}
          {isEmailUnconfirmed && (
            <button
              onClick={handleResendConfirmation}
              disabled={isResendingConfirmation}
              className="mt-3 w-full bg-blue-600 text-white rounded-md py-2 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {isResendingConfirmation
                ? "Sending..."
                : "Resend Confirmation Email"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
