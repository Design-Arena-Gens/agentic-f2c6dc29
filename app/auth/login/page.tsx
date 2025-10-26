import Link from 'next/link';
import { LoginForm } from '../../../components/forms/LoginForm';
import { getSessionUser } from '../../../lib/auth';
import { redirect } from 'next/navigation';

export default async function LoginPage() {
  const user = await getSessionUser();
  if (user) {
    redirect('/account');
  }

  return (
    <div className="bg-ebony">
      <section className="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-20">
        <div>
          <p className="text-sm uppercase tracking-[0.6em] text-saffron">Welcome Back</p>
          <h1 className="font-display text-5xl text-ivory">Log in to Continue</h1>
          <p className="mt-4 text-lg text-ivory/70">
            Access your reservations, saved addresses, and order history with a single touch.
          </p>
        </div>
        <div className="rounded-3xl border border-ivory/10 bg-ebony/80 p-8 shadow-lg">
          <LoginForm />
        </div>
        <p className="text-sm text-ivory/70">
          Don&apos;t have an account?{' '}
          <Link href="/auth/register" className="text-saffron">
            Create one now
          </Link>
        </p>
      </section>
    </div>
  );
}
