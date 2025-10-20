import RegisterForm from "./RegisterForm";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="shadow-black/25 shadow-md p-8 rounded-md">
        <h1 className="text-2xl font-bold">Create Account</h1>
        <RegisterForm />
      </div>
    </div>
  );
}
