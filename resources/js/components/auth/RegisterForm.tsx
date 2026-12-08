import { Form, Link } from '@inertiajs/react';

import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface RegisterFormProps {
    onSuccess?: () => void;
    onSwitchToLogin?: () => void;
}

export function RegisterForm({ onSuccess, onSwitchToLogin }: RegisterFormProps) {
    return (
        <Form
            action="/register"
            method="post"
            resetOnError={['password', 'password_confirmation']}
            onSuccess={() => onSuccess?.()}
            className="flex flex-col gap-4"
        >
            {({ errors, processing }) => (
                <>
                    <Input
                        label="Full name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Jane Doe"
                        error={errors.name}
                    />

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
                        autoComplete="new-password"
                        required
                        placeholder="Minimum 8 characters"
                        error={errors.password}
                    />

                    <Input
                        label="Confirm password"
                        name="password_confirmation"
                        type="password"
                        autoComplete="new-password"
                        required
                        placeholder="Repeat your password"
                        error={errors.password_confirmation}
                    />

                    <Button type="submit" disabled={processing} className="w-full">
                        {processing ? 'Creating account...' : 'Create account'}
                    </Button>

                    <p className="text-center text-xs text-zinc-500">
                        Already have an account?{' '}
                        {onSwitchToLogin ? (
                            <button
                                type="button"
                                onClick={onSwitchToLogin}
                                className="font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-700"
                            >
                                Sign in
                            </button>
                        ) : (
                            <Link
                                href="/login"
                                className="font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-700"
                            >
                                Sign in
                            </Link>
                        )}
                    </p>
                </>
            )}
        </Form>
    );
}
