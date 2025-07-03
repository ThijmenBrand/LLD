export default function Toast({ message,
    onClose,
}: {
    message: string;
    onClose: () => void;
}) {
    return (
        <div
            className="fixed bottom-4 right-4 bg-gray-800 text-white p-4 rounded shadow-lg transition-transform transform"
            style={{ zIndex: 1000 }}
            onClick={onClose}
        >
            {message}
        </div>
    );
}