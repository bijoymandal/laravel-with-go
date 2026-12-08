import { Head, Link } from '@inertiajs/react';

import { RegisterForm } from '../../components/auth/RegisterForm';

export default function Register() {
    return (
        <>
            <Head title="Create account" />
            <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 py-12">
                <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
                    <div className="mb-6 flex flex-col gap-1">
                        <Link href="/" className="text-xs font-medium text-zinc-500 hover:text-zinc-900">
                            &larr; Back to home
                        </Link>
                        <h1 className="mt-2 text-xl font-semibold text-zinc-950">Create an account</h1>
                        <p className="text-xs text-zinc-500">Fill in your details below to register.</p>
                    </div>

                    <RegisterForm />
                </div>
            </div>
        </>
    );
}
