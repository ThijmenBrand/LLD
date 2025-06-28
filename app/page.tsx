'use client';

import { InputOtp } from "@heroui/react";
import { useEffect, useState } from "react";
import { authenticate } from "./actions/auth";
import { v4 } from "uuid";

export default function AuthenticationPage() {
    const [value, setValue] = useState<string>("");

    const initClient = () => {
        const clientId = window.localStorage.getItem("clientId");
        if (clientId) {
            console.log("Client already initialized with ID:", clientId);
            return;
        }

        const uniqueId = v4(); // Generate a unique ID for the client
        window.localStorage.setItem("clientId", uniqueId);
        console.log("Client initialized with ID:", uniqueId);
    }

    const getClientId = () => {
        const clientId = window.localStorage.getItem("clientId");
        if (!clientId) {
            console.error("Client ID not found. Please initialize the client first.");
            return null;
        }
        return clientId;
    }

    useEffect(() => {
        // when 5 characters are entered, call the authenticate function
        if (value.length === 5) {
            authenticate(value, getClientId() || "")
                .then(() => {
                    window.location.href = "/szandra";
                })
                .catch((error) => {
                    console.error("Authentication failed:", error);
                    alert("Invalid code, please try again.");
                    setValue(""); // Clear the input on error
                });
        }
    }, [value]);

    useEffect(() => {
        initClient();
    }, []);

    return (
        <main className="p-0">
            <div className="flex flex-col items-center justify-center h-lvh">
                <h1>🔐</h1>
                <h3>Please enter the code</h3>

                <InputOtp length={5} value={value} allowedKeys="^[a-zA-Z0-9]*$" onValueChange={setValue} />
            </div>
        </main>
    );
}