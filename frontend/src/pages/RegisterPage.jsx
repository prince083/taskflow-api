import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { authService } from '../api';
import { registerSchema } from '../utils/validation';
import { Leaf, Eye, EyeOff } from 'lucide-react';

const RegisterPage = () => {
    const [regError, setRegError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(registerSchema),
        mode: 'onChange',
        defaultValues: { role: 'user' }
    });

    const currentRole = watch('role');

    const onSubmit = async (data) => {
        setLoading(true);
        setRegError('');
        try {
            const response = await authService.register(data);
            navigate('/login');
        } catch (err) {

            const backendErrors = err.response?.data;
            let errorMsg = 'Registration failed. Server might be down or unreachable.';

            if (backendErrors && typeof backendErrors === 'object') {
                // Collect all error messages from the backend object
                const errorParts = Object.keys(backendErrors).map(key => {
                    const value = backendErrors[key];
                    return Array.isArray(value) ? `${key}: ${value[0]}` : `${key}: ${value}`;
                });

                if (errorParts.length > 0) {
                    errorMsg = errorParts.join(' | ');
                }
            } else if (err.message) {
                errorMsg = `Connection Error: ${err.message}`;
            }

            setRegError(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const toggleRole = () => {
        setValue('role', currentRole === 'user' ? 'admin' : 'user');
    };

    return (
        <div className="login-wrapper" style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '4rem 0',
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #FDFBF7 0%, #E8F5E9 100%)'
        }}>
            <div className="clay-card animate-fade" style={{ width: '480px' }}>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{
                        background: 'var(--leafy-green)',
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem',
                        boxShadow: 'var(--clay-shadow-inset)'
                    }}>
                        <Leaf size={40} color="white" />
                    </div>
                    <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--coffee-dark)' }}>Join TaskFlow</h2>
                    <p style={{ color: '#888', marginTop: '0.5rem' }}>Create your account and stay organized</p>
                </div>

                {regError && (
                    <div style={{
                        background: '#FFEBEE',
                        padding: '1rem',
                        borderRadius: '15px',
                        color: '#D32F2F',
                        marginBottom: '1.5rem',
                        textAlign: 'center',
                        fontSize: '0.9rem',
                        boxShadow: 'inset 0 0 10px rgba(211,47,47,0.1)',
                        fontWeight: 600
                    }}>
                        {regError}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <div style={{ marginBottom: '1.2rem' }}>
                        <input {...register('username')} placeholder="Username" style={{ marginBottom: '0.3rem' }} />
                        {errors.username && <p style={{ color: '#D32F2F', fontSize: '0.75rem', marginLeft: '1rem' }}>{errors.username.message}</p>}
                    </div>

                    <div style={{ marginBottom: '1.2rem' }}>
                        <input
                            {...register('email')}
                            type="email"
                            placeholder="Email Address"
                            style={{ marginBottom: '0.3rem' }}
                        />
                        {errors.email && <p style={{ color: '#D32F2F', fontSize: '0.75rem', marginLeft: '1rem' }}>{errors.email.message}</p>}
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
                                    transform: 'translateY(-65%)', /* Adjusted for better vertical alignment */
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
                                onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(-65%) scale(0.95)'}
                                onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(-65%) scale(1)'}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        {errors.password && <p style={{ color: '#D32F2F', fontSize: '0.75rem', marginLeft: '1rem' }}>{errors.password.message}</p>}
                    </div>

                    <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <label style={{ color: '#666', fontWeight: 600 }}>Role: </label>
                        <div
                            onClick={toggleRole}
                            style={{
                                width: '120px',
                                height: '40px',
                                background: currentRole === 'admin' ? 'var(--coffee-medium)' : 'var(--leafy-green)',
                                borderRadius: '20px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                cursor: 'pointer',
                                fontWeight: 700,
                                boxShadow: 'var(--clay-shadow-inset)',
                                transition: 'all 0.3s'
                            }}
                        >
                            {currentRole.charAt(0).toUpperCase() + currentRole.slice(1)}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn-clay btn-green"
                        style={{ width: '100%', marginTop: '1rem', padding: '1.2rem' }}
                        disabled={loading}
                    >
                        {loading ? 'Creating...' : 'Register'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '2rem', color: '#666' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--coffee-medium)', fontWeight: 700 }}>Log In</Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
