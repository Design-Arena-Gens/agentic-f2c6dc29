import Link from 'next/link';
import { RegisterForm } from '../../../components/forms/RegisterForm';
import { getSessionUser } from '../../../lib/auth';
import { redirect } from 'next/navigation';

export default async function RegisterPage() {
  const user = await getSessionUser();
  if (user) {
    redirect('/account');
  }

  return (
    <div className="bg-ebony">
      <section className="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-20">
        <div>
          <p className="text-sm uppercase tracking-[0.6em] text-saffron">Join La Docce</p>
          <h1 className="font-display text-5xl text-ivory">Create Your Account</h1>
          <p className="mt-4 text-lg text-ivory/70">
            Save your favorite dishes, manage addresses, and collect invitations to exclusive chef dinners.
          </p>
        </div>
        <div className="rounded-3xl border border-ivory/10 bg-ebony/80 p-8 shadow-lg">
          <RegisterForm />
        </div>
        <p className="text-sm text-ivory/70">
          Already a member?{' '}
          <Link href="/auth/login" className="text-saffron">
            Sign in here
          </Link>
        </p>
      </section>
    </div>
  );
}
