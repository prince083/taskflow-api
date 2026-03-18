import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { authService } from '../api';
import { loginSchema } from '../utils/validation';
import { Coffee, Leaf, Eye, EyeOff } from 'lucide-react';

const LoginPage = () => {
    const [authError, setAuthError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema),
        mode: 'onChange',
    });

    const onSubmit = async (data) => {
        setLoading(true);
        setAuthError('');
        try {
            await authService.login(data);
            navigate('/dashboard');
        } catch (err) {
            setAuthError('Invalid username or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-wrapper" style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            background: 'linear-gradient(135deg, #FDFBF7 0%, #E8F5E9 100%)'
        }}>
            <div className="clay-card animate-fade" style={{ width: '450px' }}>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{
                        background: 'var(--coffee-medium)',
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem',
                        boxShadow: 'var(--clay-shadow-inset)'
                    }}>
                        <Coffee size={40} color="white" />
                    </div>
                    <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--coffee-dark)' }}>
                        TaskFlow <Leaf size={24} style={{ color: 'var(--leafy-green)' }} />
                    </h2>
                    <p style={{ color: '#888', marginTop: '0.5rem' }}>Secure access to your system</p>
                </div>

                {authError && <p style={{ color: '#D32F2F', marginBottom: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>{authError}</p>}

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div style={{ marginBottom: '1rem' }}>
                        <input
                            {...register('username')}
                            placeholder="Username"
                            style={{ marginBottom: '0.3rem' }}
                        />
                        {errors.username && <p style={{ color: '#D32F2F', fontSize: '0.75rem', marginLeft: '1rem' }}>{errors.username.message}</p>}
                    </div>

                    <div style={{ marginBottom: '1.2rem' }}>
                        <div style={{ position: 'relative' }}>
                            <input
                                {...register('password')}
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                style={{ marginBottom: '0.3rem', paddingRight: '3.5rem' }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '15px',
                                    top: '50%',
                                    transform: 'translateY(-65%)',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: '#888',
                                    padding: '0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'color 0.2s ease-in-out',
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--coffee-dark)'}
                                onMouseLeave={(e) => e.currentTarget.style.color = '#888'}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        {errors.password && <p style={{ color: '#D32F2F', fontSize: '0.75rem', marginLeft: '1rem' }}>{errors.password.message}</p>}
                    </div>

                    <button
                        type="submit"
                        className="btn-clay btn-coffee"
                        style={{ width: '100%', marginTop: '1rem', padding: '1.2rem' }}
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Sign In'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '2rem', color: '#666' }}>
                    Don't have an account? <Link to="/register" style={{ color: 'var(--leafy-green)', fontWeight: 700 }}>Register Now</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
