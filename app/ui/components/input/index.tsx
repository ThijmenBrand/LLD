import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { useState } from "react";

interface TextInputProps {
    value?: string;
    onChange?: (value: string) => void;
    onPress: (message: string) => void;
    disabled?: boolean;
}

export default function TextInput({ onPress, disabled, onChange, value }: TextInputProps) {
    const [message, setMessage] = useState<string>(value || '');

    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setMessage(newValue);
        if (onChange) {
            onChange(newValue);
        }
    };

    return (
        <div className="w-full max-w-md p-4 bg-white dark:bg-gray-800 flex flex-row items-center gap-2">
            <Input
                placeholder="Enter your message here"
                className="flex-1 h-10"
                inputMode="text"
                style={{ fontSize: '16px' }}
                value={message}
                onChange={onChangeHandler}
                disabled={disabled}
            />
            <Button
                className="h-10 px-4 min-w-0 w-auto"
                onPress={onPress.bind(null, message)}
                disabled={disabled}>Send</Button>
        </div>
    );
}