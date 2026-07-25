import { useContext } from "react";
import { AuthContext } from "../services/auth.context";
import {
    loginUser,
    registerUser,
    logoutUser,
} from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext);

    const { user, loading, setUser, setLoading } = context;

    const handleLogin = async ({ email, password }) => {
        setLoading(true);

        try {
            const data = await loginUser({ email, password });
            setUser(data.user);
            return data;
        }  finally {
            setLoading(false);
        }
    };

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true);

        try {
            const data = await registerUser({
                username,
                email,
                password,
            });

            setUser(data.user);
            return data;
        }  finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        setLoading(true);

        try {
            await logoutUser();
            setUser(null);
        }  finally {
            setLoading(false);
        }
    };

    return {
        user,
        loading,
        handleLogin,
        handleRegister,
        handleLogout,
    };
};