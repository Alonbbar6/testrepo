import PasswordResetForm from "./PasswordResetForm";

export default function PasswordResetPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="shadow-black/25 shadow-md p-8 rounded-md">
        <h1 className="text-2xl font-bold">Reset Password</h1>
        <PasswordResetForm />
      </div>
    </div>
  );
}
