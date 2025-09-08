import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage, UserRole } from '../../types';
import { ChatBubbleLeftEllipsisIcon, XMarkIcon, PaperAirplaneIcon, UserCircleIcon } from '../icons';

interface ChatWidgetProps {
    userRole: UserRole | null;
    messages: ChatMessage[];
    onSendMessage: (text: string) => void;
    onOpenAuthModal: () => void;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ userRole, messages, onSendMessage, onOpenAuthModal }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    const handleToggle = () => {
        if (!userRole) {
            onOpenAuthModal();
        } else {
            setIsOpen(prev => !prev);
        }
    };
    
    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim()) {
            onSendMessage(newMessage.trim());
            setNewMessage('');
        }
    };
    
    return (
        <div className="fixed bottom-6 right-6 z-40 font-sans flex flex-col items-end pointer-events-none">
            {/* Chat Window */}
            <div 
                className={`w-80 sm:w-96 h-[500px] bg-white rounded-xl shadow-2xl flex flex-col transition-all duration-300 ease-in-out origin-bottom-right pointer-events-auto ${isOpen && userRole ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
                aria-hidden={!isOpen}
            >
                {/* Header */}
                <div className="flex justify-between items-center p-4 bg-slate-800 text-white rounded-t-xl">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <UserCircleIcon className="w-10 h-10 text-slate-400" />
                            <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-slate-800"></span>
                        </div>
                        <div>
                            <h3 className="font-bold">Customer Support</h3>
                            <p className="text-xs text-slate-300">We'll reply as soon as possible</p>
                        </div>
                    </div>
                </div>
                {/* Messages */}
                <div className="flex-grow p-4 overflow-y-auto bg-slate-50">
                    <div className="space-y-4">
                        {/* Welcome Message */}
                        <div className="flex items-end gap-2 justify-start">
                            <UserCircleIcon className="w-6 h-6 text-slate-400 flex-shrink-0" />
                            <div className="max-w-[80%] p-3 rounded-2xl bg-slate-200 text-slate-800 rounded-bl-lg">
                                <p className="text-sm">Welcome! How can we help you today?</p>
                            </div>
                        </div>

                        {messages.map((msg) => (
                             <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                {msg.sender === 'admin' && <UserCircleIcon className="w-6 h-6 text-slate-400 flex-shrink-0" />}
                                <div className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-primary text-white rounded-br-lg' : 'bg-slate-200 text-slate-800 rounded-bl-lg'}`}>
                                    <p className="text-sm">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div ref={messagesEndRef} />
                </div>
                {/* Input */}
                <form onSubmit={handleSend} className="p-4 border-t bg-white rounded-b-xl">
                    <div className="relative">
                        <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Type a message..."
                            className="w-full pr-12 pl-4 py-3 border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors" aria-label="Send message">
                            <PaperAirplaneIcon className="w-5 h-5" />
                        </button>
                    </div>
                </form>
            </div>
            
            {/* Toggle Button */}
            <button
                onClick={handleToggle}
                className="bg-primary text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center transform transition-all duration-300 hover:scale-110 focus:outline-none mt-4 pointer-events-auto"
                aria-label={isOpen ? "Close support chat" : "Open support chat"}
            >
                <div className="relative w-8 h-8">
                    <ChatBubbleLeftEllipsisIcon className={`absolute inset-0 w-8 h-8 transition-all duration-300 ${isOpen ? 'transform rotate-90 opacity-0' : 'transform rotate-0 opacity-100'}`} />
                    <XMarkIcon className={`absolute inset-0 w-8 h-8 transition-all duration-300 ${isOpen ? 'transform rotate-0 opacity-100' : 'transform -rotate-90 opacity-0'}`} />
                </div>
            </button>
        </div>
    );
};

export default ChatWidget;