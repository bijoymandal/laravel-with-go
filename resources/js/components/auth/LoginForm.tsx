import { Form, Link } from '@inertiajs/react';

import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface LoginFormProps {
    onSuccess?: () => void;
    onSwitchToRegister?: () => void;
}

export function LoginForm({ onSuccess, onSwitchToRegister }: LoginFormProps) {
    return (
        <Form
            action="/login"
            method="post"
            resetOnError={['password']}
            onSuccess={() => onSuccess?.()}
            className="flex flex-col gap-4"
        >
            {({ errors, processing }) => (
                <>
                    <Input
                        label="Email address"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@example.com"
                        error={errors.email}
                    />

                    <Input
                        label="Password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        placeholder="••••••••"
                        error={errors.password}
                    />

                    <label className="flex items-center gap-2 text-xs text-zinc-600 select-none">
                        <input
                            type="checkbox"
                            name="remember"
                            value="true"
                            className="size-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900"
                        />
                        <span>Remember me</span>
                    </label>

                    <Button type="submit" disabled={processing} className="w-full">
                        {processing ? 'Signing in...' : 'Sign in'}
                    </Button>

                    <p className="text-center text-xs text-zinc-500">
                        Don&apos;t have an account?{' '}
                        {onSwitchToRegister ? (
                            <button
                                type="button"
                                onClick={onSwitchToRegister}
                                className="font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-700"
                            >
                                Register
                            </button>
                        ) : (
                            <Link
                                href="/register"
                                className="font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-700"
                            >
                                Register
                            </Link>
                        )}
                    </p>
                </>
            )}
        </Form>
    );
}
