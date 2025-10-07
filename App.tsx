import React, { useState, useEffect, useCallback } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import FormsPage from './pages/FormsPage';
import ChatPage from './pages/ChatPage';
import GamesPage from './pages/GamesPage';
import QuizPage from './pages/QuizPage';
import LoginPage from './pages/LoginPage';
import { User } from './types';

const App: React.FC = () => {
    const [user, setUser] = useState<User | null>(() => {
        try {
            const storedUser = localStorage.getItem('neurotalent-user');
            return storedUser ? JSON.parse(storedUser) : null;
        } catch (error) {
            return null;
        }
    });
    const [page, setPage] = useState('dashboard');

    useEffect(() => {
        if (user) {
            localStorage.setItem('neurotalent-user', JSON.stringify(user));
        } else {
            localStorage.removeItem('neurotalent-user');
        }
    }, [user]);

    const handleLogin = (loggedInUser: User) => {
        setUser(loggedInUser);
    };

    const handleLogout = () => {
        setUser(null);
    };

    const renderPage = () => {
        switch(page) {
            case 'forms': return <FormsPage />;
            case 'chat': return <ChatPage />;
            case 'games': return <GamesPage />;
            case 'quiz': return <QuizPage />;
            case 'dashboard':
            default:
                return <Dashboard />;
        }
    }
    
    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.replace('#/', '');
            setPage(hash || 'dashboard');
        };
        window.addEventListener('hashchange', handleHashChange, false);
        handleHashChange();
        return () => {
            window.removeEventListener('hashchange', handleHashChange, false);
        };
    }, []);

    if (!user) {
        return <LoginPage onLogin={handleLogin} />;
    }

    return (
        <Layout user={user} onLogout={handleLogout}>
            {renderPage()}
        </Layout>
    );
};

export default App;