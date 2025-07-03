"use client"

import { useEffect, useState, createContext, useContext } from "react";

type MessageEventContextType = {
    refreshFlag: boolean;
    setRefreshFlag: (flag: boolean) => void;
}

const MessageEventContext = createContext<MessageEventContextType | undefined>(undefined);

export function MessageEventProvider({ children }: { children: React.ReactNode }) {
    const [refreshFlag, setRefreshFlag] = useState(false);

    useEffect(() => {
        if ("serviceWorker" in navigator) {
            const handler = (event: MessageEvent) => {
                if (event.data && event.data.type === "REFRESH_PAGE") {
                    setRefreshFlag(true);
                }
            };
            navigator.serviceWorker.addEventListener("message", handler);
            return () => {
                navigator.serviceWorker.removeEventListener("message", handler);
            };
        }
    }, []);

    return (
        <MessageEventContext.Provider value={{ refreshFlag, setRefreshFlag }}>
            {children}
        </MessageEventContext.Provider>
    )
}

export function useMessageEvent() {
    const ctx = useContext(MessageEventContext);
    if (!ctx) throw new Error("useMessageEvent must be used within a MessageEventProvider");
    return ctx;
}