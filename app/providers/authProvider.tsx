"use client"

import { createContext, useContext, useEffect, useState } from "react";
import { getUser } from "../actions/auth";

type AuthContextType = {
    userId: string | null;
    loading: boolean;
};

const AuthContext = createContext<AuthContextType>({ userId: null, loading: true });

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [userId, setUserId] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        getUser().then(id => {
            setUserId(id);
            setLoading(false);
        });
    }, [])

    return (
        <AuthContext.Provider value={{ userId, loading }}>
            {children}
        </AuthContext.Provider>
    )
};

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}