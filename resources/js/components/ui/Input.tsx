import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export function Input({ label, id, name, error, className = '', ...props }: InputProps) {
    const inputId = id ?? name;

    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={inputId} className="text-xs font-medium text-zinc-700">
                {label}
            </label>
            <input
                id={inputId}
                name={name}
                aria-invalid={Boolean(error)}
                className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:outline-none focus:ring-2 ${
                    error
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-zinc-300 focus:border-zinc-900 focus:ring-zinc-900/10'
                } ${className}`}
                {...props}
            />
            {error && (
                <p role="alert" className="text-xs text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
