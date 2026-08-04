import { useState } from "react";
import { LoaderCircle, Send } from 'lucide-react';

const ChatInput = ({ onSubmit }) => {
    const [text, setText] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        setIsLoading(true);
        try {
            await onSubmit(text);
            setText('');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="chat-form">
            <input
                type="text"
                placeholder="Type your message..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                disabled={isLoading}
                className="form-input chat-input"
            />
            <button
                type="submit"
                disabled={isLoading || !text.trim()}
                className="btn-primary chat-send-btn gap-2"
            >
                {isLoading ? (
                    <LoaderCircle className="animate-spin" size={16} />
                ) : (
                    <>
                        <span>Send</span>
                        <Send size={16} />
                    </>
                )}
            </button>
        </form>
    );
}

export default ChatInput;