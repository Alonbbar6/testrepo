import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="shadow-black/25 shadow-md p-8 rounded-md">
        <h1 className="text-2xl font-bold">Welcome to the LMS</h1>
        <LoginForm />
      </div>
    </div>
  );
}
