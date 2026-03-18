import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { taskService, authService } from '../api';
import { taskSchema } from '../utils/validation';
import { CheckCircle, Circle, Plus, LogOut, Coffee, Leaf, Trash2, Edit, Users as UsersIcon } from 'lucide-react';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingTask, setEditingTask] = useState(null);
    const [view, setView] = useState('tasks');
    const navigate = useNavigate();
    const userRole = localStorage.getItem('user_role');
    const username = localStorage.getItem('username');
    const isAdmin = userRole === 'admin';

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(taskSchema),
        mode: 'onChange',
    });

    useEffect(() => {
        if (view === 'tasks') {
            fetchTasks();
        } else {
            fetchUsers();
        }
    }, [view]);

    const fetchTasks = async () => {
        setLoading(true);
        try {
            const data = await taskService.getTasks();
            setTasks(data);
        } catch (err) {
            setError('Failed to fetch tasks');
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const data = await authService.getUsers();
            setUsers(data);
        } catch (err) {
            setError('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data) => {
        try {
            if (editingTask) {
                await taskService.updateTask(editingTask.id, data);
                setEditingTask(null);
            } else {
                await taskService.createTask(data);
            }
            reset();
            fetchTasks();
        } catch (err) {
            setError('Could not save task');
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            await taskService.deleteTask(id);
            fetchTasks();
        } catch (err) {
            setError('Could not delete task');
        }
    };

    const toggleStatus = async (task) => {
        try {
            const newStatus = task.status === 'pending' ? 'completed' : 'pending';
            await taskService.updateTask(task.id, { ...task, status: newStatus });
            fetchTasks();
        } catch (err) {
            setError('Could not update status');
        }
    };

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    return (
        <div className="app-container">
            <aside className="sidebar clay-card" style={{ borderRadius: '0 var(--clay-radius) var(--clay-radius) 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '3rem' }}>
                    <Coffee size={32} color="var(--coffee-medium)" />
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>TaskFlow</h1>
                </div>

                <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div
                        onClick={() => setView('tasks')}
                        style={{
                            background: view === 'tasks' ? 'var(--leafy-green)' : 'transparent',
                            color: view === 'tasks' ? 'white' : '#666',
                            padding: '1rem',
                            borderRadius: '15px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            cursor: 'pointer',
                            boxShadow: view === 'tasks' ? 'var(--clay-shadow-inset)' : 'none',
                            fontWeight: 700,
                            transition: 'all 0.3s'
                        }}
                    >
                        <Leaf size={20} /> Dashboard
                    </div>

                    {isAdmin && (
                        <div
                            onClick={() => setView('users')}
                            style={{
                                background: view === 'users' ? 'var(--coffee-medium)' : 'transparent',
                                color: view === 'users' ? 'white' : '#666',
                                padding: '1rem',
                                borderRadius: '15px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                cursor: 'pointer',
                                boxShadow: view === 'users' ? 'var(--clay-shadow-inset)' : 'none',
                                fontWeight: 700,
                                transition: 'all 0.3s'
                            }}
                        >
                            <UsersIcon size={20} /> Users List
                        </div>
                    )}
                </nav>

                <button
                    onClick={handleLogout}
                    className="btn-clay"
                    style={{ background: '#FFEBEE', color: '#D32F2F', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}
                >
                    <LogOut size={18} /> Logout
                </button>
            </aside>

            <main className="main-content">
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                    <div>
                        <p style={{ color: 'var(--leafy-green)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                            Welcome, {username}! 👋
                        </p>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 800 }}>
                            {view === 'tasks' ? (isAdmin ? 'Global Tasks' : 'My Tasks') : 'User Management'}
                        </h2>
                        <p style={{ color: '#888' }}>
                            {view === 'tasks' ? 'Seamlessly manage your daily flow.' : 'Overview of all registered users.'}
                        </p>
                    </div>
                </header>

                {error && <div className="clay-card" style={{ color: '#D32F2F', marginBottom: '2rem', padding: '1rem' }}>{error}</div>}

                {view === 'tasks' ? (
                    <>
                        <section className="clay-card animate-fade" style={{ marginBottom: '3rem' }}>
                            <h3 style={{ marginBottom: '1.5rem', fontWeight: 700 }}>{editingTask ? 'Edit Task' : 'Add New Task'}</h3>
                            <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <div style={{ flex: 1 }}>
                                    <input
                                        {...register('title')}
                                        placeholder="Task Title"
                                        style={{ marginBottom: '0.3rem' }}
                                    />
                                    {errors.title && <p style={{ color: '#D32F2F', fontSize: '0.75rem', marginLeft: '1rem', marginBottom: '1rem' }}>{errors.title.message}</p>}

                                    <input
                                        {...register('description')}
                                        placeholder="Description"
                                        style={{ marginBottom: '0.3rem' }}
                                    />
                                    {errors.description && <p style={{ color: '#D32F2F', fontSize: '0.75rem', marginLeft: '1rem' }}>{errors.description.message}</p>}
                                </div>
                                <button type="submit" className="btn-clay btn-green" style={{ height: '60px', padding: '0 2rem' }}>
                                    {editingTask ? <Edit /> : <Plus />}
                                </button>
                            </form>
                            {editingTask && (
                                <button
                                    onClick={() => { setEditingTask(null); reset(); }}
                                    style={{ marginTop: '1rem', background: 'none', border: 'none', color: '#888', cursor: 'pointer', textDecoration: 'underline' }}
                                >
                                    Cancel Edit
                                </button>
                            )}
                        </section>

                        <section className="task-list">
                            {loading ? (
                                <p>Loading tasks...</p>
                            ) : tasks.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '4rem', color: '#aaa' }}>
                                    <Coffee size={80} style={{ opacity: 0.1, marginBottom: '1rem' }} />
                                    <p>No tasks found. Start by adding one!</p>
                                </div>
                            ) : (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                                    {tasks.map((task) => (
                                        <div key={task.id} className="clay-card animate-fade" style={{ position: 'relative' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                                <span style={{
                                                    fontSize: '0.8rem',
                                                    background: task.status === 'completed' ? '#E8F5E9' : '#FFFDE7',
                                                    color: task.status === 'completed' ? '#2E7D32' : '#FBC02D',
                                                    padding: '0.3rem 0.8rem',
                                                    borderRadius: '10px',
                                                    fontWeight: 700,
                                                    textTransform: 'uppercase'
                                                }}>
                                                    {task.status}
                                                </span>
                                                <button
                                                    onClick={() => toggleStatus(task)}
                                                    style={{ border: 'none', background: 'none', cursor: 'pointer', color: task.status === 'completed' ? 'var(--leafy-green)' : '#ccc' }}
                                                >
                                                    {task.status === 'completed' ? <CheckCircle /> : <Circle />}
                                                </button>
                                            </div>
                                            <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', textDecoration: task.status === 'completed' ? 'line-through' : 'none' }}>
                                                {task.title}
                                            </h4>
                                            <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{task.description}</p>

                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eee', paddingTop: '1rem' }}>
                                                <span style={{ fontSize: '0.7rem', color: '#bbb' }}>By: {task.user}</span>
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <button
                                                        onClick={() => {
                                                            setEditingTask(task);
                                                            setValue('title', task.title);
                                                            setValue('description', task.description);
                                                        }}
                                                        style={{ border: 'none', background: '#F5F5F5', padding: '0.5rem', borderRadius: '10px', cursor: 'pointer' }}
                                                    >
                                                        <Edit size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteTask(task.id)}
                                                        style={{ border: 'none', background: '#FFEBEE', color: '#D32F2F', padding: '0.5rem', borderRadius: '10px', cursor: 'pointer' }}
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>
                    </>
                ) : (
                    <section className="animate-fade">
                        {loading ? (
                            <p>Loading users...</p>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                                {users.map(u => {
                                    const isSelf = u.username === localStorage.getItem('username');
                                    return (
                                        <div key={u.id} className="clay-card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', position: 'relative' }}>
                                            <div style={{
                                                width: '60px',
                                                height: '60px',
                                                borderRadius: '50%',
                                                background: u.role === 'admin' ? 'var(--coffee-medium)' : 'var(--leafy-green)',
                                                color: 'white',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontWeight: 800,
                                                fontSize: '1.5rem',
                                                boxShadow: 'var(--clay-shadow-inset)',
                                                flexShrink: 0
                                            }}>
                                                {u.username.charAt(0).toUpperCase()}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                    <h4 style={{ fontWeight: 800 }}>{u.username} {isSelf && '(You)'}</h4>
                                                    {!isSelf && (
                                                        <button
                                                            onClick={async () => {
                                                                if (window.confirm(`Delete user ${u.username}?`)) {
                                                                    await authService.deleteUser(u.id);
                                                                    fetchUsers();
                                                                }
                                                            }}
                                                            style={{ border: 'none', background: '#FFEBEE', color: '#D32F2F', padding: '0.4rem', borderRadius: '10px', cursor: 'pointer' }}
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    )}
                                                </div>
                                                <p style={{ fontSize: '0.8rem', color: '#888' }}>{u.email}</p>
                                                <span style={{
                                                    fontSize: '0.6rem',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '1px',
                                                    background: '#eee',
                                                    padding: '2px 8px',
                                                    borderRadius: '5px',
                                                    fontWeight: 700
                                                }}>
                                                    {u.role}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </section>
                )}
            </main>
        </div>
    );
};

export default Dashboard;
