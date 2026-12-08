import { Modal } from '../ui/Modal';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

export type AuthModalMode = 'login' | 'register' | null;

interface AuthModalProps {
    mode: AuthModalMode;
    onChangeMode: (mode: AuthModalMode) => void;
}

export function AuthModal({ mode, onChangeMode }: AuthModalProps) {
    const isLogin = mode === 'login';

    return (
        <Modal
            open={mode !== null}
            onClose={() => onChangeMode(null)}
            title={isLogin ? 'Sign in to your account' : 'Create a new account'}
            description={
                isLogin
                    ? 'Enter your credentials to access your dashboard.'
                    : 'Fill in your details below to get started.'
            }
        >
            {isLogin ? (
                <LoginForm onSuccess={() => onChangeMode(null)} onSwitchToRegister={() => onChangeMode('register')} />
            ) : (
                <RegisterForm onSuccess={() => onChangeMode(null)} onSwitchToLogin={() => onChangeMode('login')} />
            )}
        </Modal>
    );
}
