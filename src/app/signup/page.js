import SignupForm from "@/components/auth/SignupForm";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Sign Up",
};

export default async function SignupPage() {
  const session = await getSession();

  if (session) {
    redirect("/cards");
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md animate-slide-up">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Create Account
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Join us to access the card directory
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/60 bg-white/70 p-8 shadow-soft backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/70">
          <SignupForm />
        </div>
      </div>
    </div>
  );
}
