import { useRef } from "react";
import { FiImage, FiSend } from "react-icons/fi";

interface TextInputProps {
    value: string;
    onChange: (value: string) => void;
    onPress: (message: string) => void;
    onImageUpload?: (file: File) => void;
    disabled?: boolean;
}

export default function TextInput({ onPress, disabled, onImageUpload, onChange, value }: TextInputProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    return (
        <div className="max-w-2xl mx-auto w-full p-3 pb-6">
            <div className="flex items-center bg-gray-100 rounded-full px-2 py-1 gap-3">
                {/* Image upload button */}
                <button
                    type="button"
                    className="text-fuchsia-500 hover:bg-pink-400/10 rounded-full p-2 transition"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={disabled}
                >
                    <FiImage size={16} />
                </button>
                <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={e => {
                        const file = e.target.files?.[0];
                        if (file && onImageUpload) onImageUpload(file);
                        e.target.value = "";
                    }}
                />
                {/* Text input */}
                <input
                    className="flex-1 bg-transparent outline-none text-lg text-black placeholder:text-gray-400"
                    placeholder="Type something..."
                    value={value}
                    onChange={e => onChange(e.target.value)}
                    disabled={disabled}
                />
                {/* Send button */}
                <button
                    type="button"
                    className="hover:bg-fuchsia-200 transition rounded-full w-12 h-12 flex items-center justify-center aspect-square"
                    onClick={() => onPress(value)}
                    disabled={disabled}
                >
                    <FiSend size={16} className="text-fuchsia-500" />
                </button>
            </div>
        </div>

    );
}