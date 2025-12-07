import React, { useState } from 'react';

const ChatBox: React.FC = () => {
    const [userInput, setUserInput] = useState('');
    const [messages, setMessages] = useState<{ user: string; bot: string }[]>([]);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUserInput(event.target.value);
    };

    const handleSendMessage = async () => {
        if (!userInput.trim()) return;

        const newMessage = { user: userInput, bot: '' };
        setMessages([...messages, newMessage]);
        setUserInput('');

        try {
            const response = await fetch('http://localhost:5000/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: userInput }),
            });

            const data = await response.json();
            newMessage.bot = data.reply;
            setMessages([...messages, newMessage]);
        } catch (error) {
            newMessage.bot = 'Có lỗi xảy ra khi gửi tin nhắn.';
            setMessages([...messages, newMessage]);
        }
    };

    return (
        <div className="chatbox">
            <div className="messages">
                {messages.map((msg, index) => (
                    <div key={index}>
                        <strong>Bạn:</strong> {msg.user}
                        <br />
                        <strong>Chatbot:</strong> {msg.bot}
                    </div>
                ))}
            </div>
            <input
                type="text"
                value={userInput}
                onChange={handleInputChange}
                placeholder="Nhập tin nhắn..."
            />
            <button onClick={handleSendMessage}>Gửi</button>
        </div>
    );
};

export default ChatBox;