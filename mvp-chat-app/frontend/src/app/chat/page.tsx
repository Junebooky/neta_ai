"use client";

import { useState, useEffect, FormEvent, useRef } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/axiosConfig';

interface Message {
  id?: string; // Optional, if you get IDs from backend history
  type: 'user' | 'ai';
  text: string;
  timestamp?: Date; // Optional, for sorting or display
}

// Helper to parse history from backend
// Backend sends: { user_message: string, ai_response: string, created_at: string }
interface BackendHistoryMessage {
  user_message: string;
  ai_response: string;
  created_at: string;
}

const ChatPage = () => {
  const [currentMessage, setCurrentMessage] = useState('');
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false); // For loading state during API calls
  const [error, setError] = useState<string | null>(null); // For displaying errors
  const router = useRouter();
  const messagesEndRef = useRef<HTMLDivElement>(null); // For auto-scrolling

  // 1. Auth Check and Fetch History
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      router.push('/login');
      return; // Stop further execution if not authenticated
    }

    const fetchHistory = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await apiClient.get<BackendHistoryMessage[]>('/chat/history');
        const formattedHistory: Message[] = [];
        response.data.forEach(item => {
          formattedHistory.push({ type: 'user', text: item.user_message, timestamp: new Date(item.created_at) });
          formattedHistory.push({ type: 'ai', text: item.ai_response, timestamp: new Date(item.created_at) });
        });
        // Sort messages by timestamp just in case they are not perfectly interleaved or if needed
        formattedHistory.sort((a, b) => (a.timestamp?.getTime() || 0) - (b.timestamp?.getTime() || 0));
        setChatMessages(formattedHistory);
      } catch (err: any) {
        console.error('Error fetching chat history:', err);
        setError('Failed to load chat history.');
        if (err.response && (err.response.status === 401 || err.response.status === 403)) {
          // Token might be invalid or expired
          localStorage.removeItem('authToken');
          router.push('/login');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, [router]);

  // 2. Auto-scrolling
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);


  // 3. Handle Message Sending
  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentMessage.trim()) return;

    const userMessage: Message = { type: 'user', text: currentMessage.trim(), timestamp: new Date() };
    setChatMessages(prevMessages => [...prevMessages, userMessage]);
    setCurrentMessage('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiClient.post('/chat/send', { message: userMessage.text });
      const aiMessage: Message = { type: 'ai', text: response.data.ai_response, timestamp: new Date() };
      setChatMessages(prevMessages => [...prevMessages, aiMessage]);
    } catch (err: any) {
      console.error('Error sending message:', err);
      setError('Failed to send message or get AI response.');
      // Optionally, remove the user's message if sending failed or add an error indicator
       setChatMessages(prevMessages => prevMessages.filter(msg => msg !== userMessage)); // Example: remove optimistic user message
       alert('Error: Could not send message. Please try again.'); // Simple alert for now
    } finally {
      setIsLoading(false);
    }
  };

  // 4. Handle Logout
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    router.push('/login');
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-4 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-semibold">Chat with AI</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-md text-sm font-medium"
        >
          Logout
        </button>
      </header>

      {/* Chat Messages Area */}
      <main className="flex-grow p-4 overflow-y-auto space-y-4">
        {isLoading && chatMessages.length === 0 && <p className="text-center text-gray-500">Loading history...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}
        
        {chatMessages.map((msg, index) => (
          <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg shadow ${
                msg.type === 'user'
                  ? 'bg-indigo-500 text-white'
                  : 'bg-white text-gray-800'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              {/* Optional: Display timestamp */}
              {/* {msg.timestamp && <p className="text-xs mt-1 text-gray-400">{msg.timestamp.toLocaleTimeString()}</p>} */}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} /> {/* Element to scroll to */}
      </main>

      {/* Message Input Area */}
      <footer className="bg-white p-4 border-t border-gray-200 shadow-up">
        <form onSubmit={handleSendMessage} className="flex space-x-3">
          <input
            type="text"
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-grow px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
            disabled={isLoading && chatMessages.length > 0} // Disable input when AI is responding after history loaded
          />
          <button
            type="submit"
            className="px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-indigo-300"
            disabled={isLoading && chatMessages.length > 0 || !currentMessage.trim()}
          >
            Send
          </button>
        </form>
      </footer>
    </div>
  );
};

export default ChatPage;
