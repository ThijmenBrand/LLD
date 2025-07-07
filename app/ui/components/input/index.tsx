import { useEffect, useRef, useState } from "react";
import { FiCamera, FiSend } from "react-icons/fi";
import { setThemeColor } from "../../utils/theme";

interface TextInputProps {
    value: string;
    onChange: (value: string) => void;
    onPress: (message: string) => void;
    onImageUpload?: (file: File) => void;
    confirmation?: string | null;
    onConfirmationClear?: (value: string | null) => void // Optional callback to clear confirmation
    disabled?: boolean;
}

export default function TextInput({ onPress, disabled, onImageUpload, onChange, value, confirmation, onConfirmationClear }: TextInputProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [sent, setSent] = useState<boolean>(false);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            setPreview(null);
            setSelectedFile(null);
            return;
        }

        setThemeColor("#000000"); // Set theme color to black when an image is selected
        setSelectedFile(file);
        setPreview(URL.createObjectURL(file));
        event.target.value = ""; // Clear the input after selection
    }

    const handleSend = () => {
        if (preview && selectedFile && onImageUpload) {
            setThemeColor("#ffffff"); // Reset theme color to white after sending image
            onImageUpload(selectedFile);
            setPreview(null);
            setSelectedFile(null);
        } else {
            onPress(value);
        }
    }

    const handleRemovePreview = () => {
        if (preview) {
            URL.revokeObjectURL(preview); // Free up memory
        }

        setPreview(null);
        setSelectedFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = ""; // Clear the file input
        }
    }

    useEffect(() => {
        if (confirmation) {
            setSent(true);
            setTimeout(() => {
                setSent(false);
                if (onConfirmationClear) {
                    onConfirmationClear(null); // Clear confirmation message
                }
            }, 2000); // Clear confirmation after 2 seconds
        }
    }, [confirmation]);

    return (
        <div className="max-w-2xl mx-auto w-full p-3 pb-6">
            {/* Preview image */}
            {preview && (
                <div className="fixed inset-0 z-40 flex flex-col items-center bg-black">
                    <img src={preview} alt="Preview" className="max-h-[90vh] w-full object-contain rounded-lg mb-2" />
                    <button
                        type="button"
                        className="text-xs text-red-500 underline"
                        onClick={handleRemovePreview}
                    >
                        Remove
                    </button>
                </div>
            )}
            {sent && (
                <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50">
                    <div className="text-fuchsia-500 px-6 py-2 animate-slide-up-fade">
                        {confirmation}
                    </div>
                </div>
            )}
            <div className="fixed bottom-0 left-0 w-full z-50 flex items-center">
                <div
                    className={`w-[90%] max-w-2xl flex items-center rounded-full px-2 py-1 gap-3 mx-auto mb-4 justify-between
                    ${preview ? "bg-transparent" : "bg-gray-100"}`}
                >                    {/* Image upload button */}
                    <button
                        type="button"
                        className="text-fuchsia-500 hover:bg-pink-400/10 rounded-full p-2 transition"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={disabled}
                    >
                        <FiCamera size={16} />
                    </button>
                    <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        style={{ display: "none" }}
                        onChange={handleFileChange}
                    />
                    {/* Text input */}
                    {!preview && (
                        <input
                            className="flex-1 bg-transparent outline-none text-lg text-black placeholder:text-gray-400"
                            placeholder="Type something..."
                            value={value}
                            onChange={e => onChange(e.target.value)}
                            disabled={disabled || !!preview}
                        />
                    )}
                    {/* Send button */}
                    <button
                        type="button"
                        className="hover:bg-fuchsia-200 transition rounded-full w-12 h-12 flex items-center justify-center aspect-square"
                        onClick={handleSend}
                        disabled={disabled}
                    >
                        <FiSend size={16} className="text-fuchsia-500" />
                    </button>
                </div>
            </div>
        </div>

    );
}