import { Form, Link, usePage } from '@inertiajs/react';
import { useState, type ReactNode } from 'react';

import type { SharedProps } from '../types';
import { AuthModal, type AuthModalMode } from '../components/auth/AuthModal';
import { Button } from '../components/ui/Button';

interface AppLayoutProps {
    children: ReactNode;
    transparentHeader?: boolean;
}

export function AppLayout({ children, transparentHeader = false }: AppLayoutProps) {
    const { name, auth } = usePage<SharedProps>().props;
    const [authModal, setAuthModal] = useState<AuthModalMode>(null);

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <header
                className={`relative z-20 ${
                    transparentHeader ? 'bg-transparent' : 'border-b border-zinc-200 bg-white'
                }`}
            >
                <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                    <Link href="/" className="text-sm font-semibold tracking-tight text-zinc-950">
                        {name || 'Laravel'}
                    </Link>

                    <nav className="flex items-center gap-2">
                        {auth.user ? (
                            <>
                                <Link
                                    href="/dashboard"
                                    className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950"
                                >
                                    Dashboard
                                </Link>
                                <span className="hidden text-xs text-zinc-500 sm:inline">{auth.user.name}</span>
                                <Form action="/logout" method="post">
                                    {({ processing }) => (
                                        <Button type="submit" variant="secondary" size="sm" disabled={processing}>
                                            {processing ? 'Signing out...' : 'Log out'}
                                        </Button>
                                    )}
                                </Form>
                            </>
                        ) : (
                            <>
                                <Button variant="ghost" size="sm" onClick={() => setAuthModal('login')}>
                                    Log in
                                </Button>
                                <Button variant="primary" size="sm" onClick={() => setAuthModal('register')}>
                                    Register
                                </Button>
                            </>
                        )}
                    </nav>
                </div>
            </header>

            <main>{children}</main>

            <AuthModal mode={authModal} onChangeMode={setAuthModal} />
        </div>
    );
}
