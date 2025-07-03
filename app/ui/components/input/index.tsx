import { Button } from "@heroui/button";
import { Input } from "@heroui/input";

interface TextInputProps {
    value: string;
    onChange: (value: string) => void;
    onPress: (message: string) => void;
    disabled?: boolean;
}

export default function TextInput({ onPress, disabled, onChange, value }: TextInputProps) {

    return (
        <div className="w-full max-w-md p-4 bg-white dark:bg-gray-800 flex flex-row items-center gap-2">
            <Input
                placeholder="Enter your message here"
                className="flex-1 h-10"
                inputMode="text"
                style={{ fontSize: '16px' }}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
            />
            <Button
                className="h-10 px-4 min-w-0 w-auto"
                onPress={onPress.bind(null, value)}
                disabled={disabled}>Send</Button>
        </div>
    );
}