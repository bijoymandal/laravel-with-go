import { Head, usePage } from '@inertiajs/react';

import { AppLayout } from '../layouts/AppLayout';
import type { SharedProps } from '../types';

export default function Dashboard() {
    const { auth } = usePage<SharedProps>().props;
    const user = auth.user;

    return (
        <AppLayout>
            <Head title="Dashboard" />
            <div className="mx-auto max-w-5xl px-6 py-10">
                <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
                    <h1 className="text-xl font-semibold text-zinc-950">Dashboard</h1>
                    <p className="mt-1 text-sm text-zinc-600">
                        You are signed in as <span className="font-medium text-zinc-900">{user?.name}</span>.
                    </p>

                    {user && (
                        <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-zinc-100 pt-6 sm:grid-cols-3">
                            <div>
                                <dt className="text-xs font-medium text-zinc-500">User ID</dt>
                                <dd className="mt-1 text-sm text-zinc-900">{user.id}</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-medium text-zinc-500">Name</dt>
                                <dd className="mt-1 text-sm text-zinc-900">{user.name}</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-medium text-zinc-500">Email</dt>
                                <dd className="mt-1 text-sm text-zinc-900">{user.email}</dd>
                            </div>
                        </dl>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
