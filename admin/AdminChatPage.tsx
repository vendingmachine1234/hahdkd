import React, { useState, useEffect, useRef } from 'react';
import type { ChatMessage } from '../../types';
import { ChatBubbleLeftEllipsisIcon, PaperAirplaneIcon, UserCircleIcon, ShieldCheckIcon, BackIcon } from '../../components/icons';

interface AdminChatPageProps {
    allChats: { [userName: string]: ChatMessage[] };
    onAdminReply: (text: string, userName: string) => void;
}

const AdminChatPage: React.FC<AdminChatPageProps> = ({ allChats, onAdminReply }) => {
    const [selectedUser, setSelectedUser] = useState<string | null>(null);
    const [message, setMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const sortedUsers = Object.keys(allChats).sort((a, b) => {
        const lastMessageA = allChats[a][allChats[a].length - 1];
        const lastMessageB = allChats[b][allChats[b].length - 1];
        if (!lastMessageA) return 1;
        if (!lastMessageB) return -1;
        return new Date(lastMessageB.timestamp).getTime() - new Date(lastMessageA.timestamp).getTime();
    });

    useEffect(() => {
        // On desktop, select the first user by default
        if (!selectedUser && sortedUsers.length > 0 && window.innerWidth >= 768) {
            setSelectedUser(sortedUsers[0]);
        }
         if (selectedUser && !sortedUsers.includes(selectedUser)) {
            setSelectedUser(sortedUsers.length > 0 ? sortedUsers[0] : null);
        }
    }, [sortedUsers, selectedUser]);

     useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [selectedUser, allChats]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (message.trim() && selectedUser) {
            onAdminReply(message, selectedUser);
            setMessage('');
        }
    };
    
    const formatTimestamp = (timestamp: string) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const handleUserSelect = (userName: string) => {
        setSelectedUser(userName);
    };
    
    return (
        <div className="h-[75vh] flex bg-white rounded-lg shadow-md overflow-hidden font-sans">
            {/* User List Sidebar */}
            <aside className={`w-full md:w-auto md:max-w-xs border-r flex flex-col bg-slate-50 transition-all duration-300 ${selectedUser ? 'hidden md:flex' : 'flex'}`}>
                <div className="p-4 border-b">
                    <h2 className="text-xl font-bold text-slate-800">Conversations</h2>
                </div>
                <div className="overflow-y-auto flex-grow">
                    {sortedUsers.map(userName => {
                        const lastMessage = allChats[userName][allChats[userName].length - 1];
                        return (
                             <button
                                key={userName}
                                onClick={() => handleUserSelect(userName)}
                                className={`w-full text-left p-4 hover:bg-slate-100 transition-colors border-l-4 ${selectedUser === userName ? 'bg-white border-primary' : 'border-transparent'}`}
                            >
                                <div className="flex items-center gap-3">
                                    <UserCircleIcon className="w-10 h-10 text-slate-400 flex-shrink-0"/>
                                    <div className="flex-grow overflow-hidden">
                                        <div className="flex justify-between items-center">
                                            <p className="font-semibold text-slate-800 truncate">{userName}</p>
                                            {lastMessage && <p className="text-xs text-slate-500 flex-shrink-0">{formatTimestamp(lastMessage.timestamp)}</p>}
                                        </div>
                                        <p className="text-sm text-slate-500 truncate">
                                            {lastMessage ? lastMessage.text : 'No messages yet'}
                                        </p>
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </aside>

            {/* Main Chat Area */}
            <main className={`flex-1 flex flex-col ${selectedUser ? 'flex' : 'hidden md:flex'}`}>
                {selectedUser ? (
                    <>
                        {/* Header */}
                        <div className="p-4 border-b flex items-center gap-3 bg-white shrink-0">
                             <button 
                                onClick={() => setSelectedUser(null)} 
                                className="md:hidden mr-2 p-1 text-slate-500 hover:text-slate-800 rounded-full hover:bg-slate-100"
                                aria-label="Back to conversations"
                            >
                                <BackIcon className="w-6 h-6" />
                            </button>
                            <UserCircleIcon className="w-10 h-10 text-slate-400" />
                            <h3 className="font-bold text-lg text-slate-800">{selectedUser}</h3>
                        </div>
                        {/* Messages */}
                         <div className="flex-grow p-6 overflow-y-auto bg-slate-100">
                            <div className="space-y-4">
                               {(allChats[selectedUser] || []).map((msg) => (
                                    <div key={msg.id} className={`flex items-end gap-3 ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                                        {msg.sender === 'user' && <UserCircleIcon className="w-8 h-8 text-slate-400 flex-shrink-0" />}
                                        <div className={`max-w-[70%] p-3 rounded-2xl ${msg.sender === 'admin' ? 'bg-primary text-white rounded-br-lg' : 'bg-white text-slate-800 rounded-bl-lg shadow-sm'}`}>
                                            <p className="text-sm">{msg.text}</p>
                                        </div>
                                         {msg.sender === 'admin' && <div className="p-1.5 bg-slate-200 rounded-full flex-shrink-0"><ShieldCheckIcon className="w-5 h-5 text-slate-500" /></div>}
                                    </div>
                                ))}
                            </div>
                             <div ref={messagesEndRef} />
                        </div>
                        {/* Input */}
                         <form onSubmit={handleSendMessage} className="p-4 border-t bg-slate-50">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder={`Reply to ${selectedUser}...`}
                                    className="w-full pr-14 pl-4 py-3 border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors" aria-label="Send message">
                                    <PaperAirplaneIcon className="w-5 h-5" />
                                </button>
                            </div>
                        </form>
                    </>
                ) : (
                    <div className="flex-grow flex-col items-center justify-center text-center text-slate-500 bg-slate-50 hidden md:flex">
                        <ChatBubbleLeftEllipsisIcon className="w-24 h-24 text-slate-300" />
                        <h2 className="mt-4 text-xl font-semibold">Select a conversation</h2>
                        <p>Choose a user from the list to view and reply to messages.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminChatPage;