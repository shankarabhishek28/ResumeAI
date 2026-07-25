import { createBrowserRouter, Navigate } from 'react-router';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Protected from './components/protected';
import Home from './features/ai/interview/pages/Home';
import Interview from './features/ai/interview/pages/Interview';

const routes = [
    {
        path: '/login',
        element: <Login />,
    },
    {
        path: '/register',
        element: <Register />,
    },
    {
        path: '/dashboard',
        element: <Protected><Dashboard /></Protected>,
    },
    {
        path: '/home',
        element: <Protected><Home /></Protected>,
    },
    {
        path: '/interview/:interviewId',
        element: <Protected><Interview /></Protected>,
    },
    {
        path: '*',
        element: <Navigate to="/login" replace />,
    },
];

export const router = createBrowserRouter(routes);
