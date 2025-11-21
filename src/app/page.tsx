'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, MessageCircle, Phone, User, GraduationCap, RefreshCw } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface Session {
  name?: string;
  phone?: string;
  stage: string;
}

export default function TapasyaChatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [session, setSession] = useState<Session>({ stage: 'initial' });
  const [isChatOpen, setIsChatOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sessionId = useRef(`session_${Date.now()}_${Math.random().toString(36).substring(2)}`);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Initial welcome message
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        id: '1',
        type: 'bot',
        content: "Hi 👋! Welcome to Tapasya College of Commerce and Management. I'm here to help you with any questions about our courses, admissions, fees, and facilities.\n\nTo get started, may I have your name please?",
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, [messages.length]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputMessage,
          sessionId: sessionId.current
        }),
      });

      const data = await response.json();
      
      if (data.session) {
        setSession(data.session);
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: data.response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: "I apologize, but I'm experiencing some technical difficulties. Please try again, or you can contact us directly at +91 888 555 6611 for immediate assistance.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickQuestions = [
    "What courses do you offer?",
    "Tell me about fees",
    "Where are your branches?",
    "Admission process",
    "Placement information"
  ];

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
  };

  const clearChat = () => {
    setMessages([]);
    setSession({ stage: 'initial' });
    sessionId.current = `session_${Date.now()}_${Math.random().toString(36).substring(2)}`;
    // Trigger the welcome message
    const welcomeMessage: Message = {
      id: '1',
      type: 'bot',
      content: "Hi 👋! Welcome to Tapasya College of Commerce and Management. I'm here to help you with any questions about our courses, admissions, fees, and facilities.\n\nTo get started, may I have your name please?",
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  };

  return (
    <div className="min-h-screen bg-black bg-gradient-to-br from-gray-900 to-black">
      {/* Header */}
      <header className="bg-black border-b-2 neon-green neon-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-black neon-green neon-border rounded-lg flex items-center justify-center neon-box-shadow">
                <GraduationCap className="w-6 h-6 neon-green neon-glow" />
              </div>
              <div>
                <h1 className="text-xl font-bold neon-green neon-glow neon-pulse">Tapasya College</h1>
                <p className="text-sm neon-cyan neon-glow">AI Assistant</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={clearChat}
                className="flex items-center space-x-1 px-3 py-1 text-sm neon-pink neon-border rounded-lg neon-button hover:neon-box-shadow transition-all"
              >
                <RefreshCw className="w-4 h-4 neon-glow" />
                <span>New Chat</span>
              </button>
              <div className="flex items-center space-x-2 text-sm neon-yellow neon-glow">
                <Phone className="w-4 h-4 neon-glow" />
                <span>+91 888 555 6611</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold neon-pink neon-glow neon-flicker mb-4">
            Welcome to Tapasya College AI Assistant
          </h2>
          <p className="text-lg neon-cyan neon-glow max-w-2xl mx-auto">
            Get instant answers about our courses, admissions, fees, and facilities. 
            Our AI assistant is here to help students and parents 24/7.
          </p>
        </div>

        {/* Chat Interface */}
        <div className="bg-black neon-green neon-border rounded-2xl neon-box-shadow overflow-hidden">
          {/* Session Info */}
          {(session.name || session.phone) && (
            <div className="bg-gray-900 px-6 py-3 border-b-2 neon-purple neon-border">
              <div className="flex items-center space-x-4 text-sm">
                {session.name && (
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4 neon-purple neon-glow" />
                    <span className="neon-purple neon-glow">Name: {session.name}</span>
                  </div>
                )}
                {session.phone && (
                  <div className="flex items-center space-x-1">
                    <Phone className="w-4 h-4 neon-purple neon-glow" />
                    <span className="neon-purple neon-glow">Phone: {session.phone}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4 bg-gray-900">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl neon-border ${
                    message.type === 'user'
                      ? 'bg-black neon-pink neon-glow neon-box-shadow'
                      : 'bg-black neon-green neon-glow neon-box-shadow'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <p className={`text-xs mt-1 ${
                    message.type === 'user' ? 'neon-pink opacity-70' : 'neon-green opacity-70'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-black neon-cyan neon-border rounded-2xl px-4 py-2 neon-box-shadow">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-cyan-400 neon-cyan neon-glow rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-cyan-400 neon-cyan neon-glow rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-cyan-400 neon-cyan neon-glow rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length <= 2 && (
            <div className="px-6 py-4 bg-gray-900 border-t-2 neon-yellow neon-border">
              <p className="text-sm font-medium neon-yellow neon-glow mb-3">Quick Questions:</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(question)}
                    className="px-3 py-1 bg-black neon-yellow neon-border rounded-full text-sm neon-button hover:neon-box-shadow transition-all"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-6 border-t-2 neon-green neon-border bg-gray-900">
            <div className="flex space-x-4">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 bg-black neon-green neon-border rounded-full focus:outline-none neon-glow focus:neon-box-shadow transition-all placeholder-gray-400"
                disabled={isLoading}
              />
              <button
                onClick={sendMessage}
                disabled={isLoading || !inputMessage.trim()}
                className="px-6 py-2 bg-black neon-pink neon-border rounded-full neon-button hover:neon-box-shadow focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 transition-all"
              >
                <Send className="w-4 h-4 neon-glow" />
                <span>Send</span>
              </button>
            </div>
          </div>
        </div>

        {/* College Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-black neon-blue neon-border rounded-xl p-6 neon-box-shadow">
            <h3 className="font-semibold neon-blue neon-glow mb-2">16,000+ Students</h3>
            <p className="neon-blue opacity-80 text-sm">Trusted by thousands of students across South India</p>
          </div>
          <div className="bg-black neon-purple neon-border rounded-xl p-6 neon-box-shadow">
            <h3 className="font-semibold neon-purple neon-glow mb-2">28+ Branches</h3>
            <p className="neon-purple opacity-80 text-sm">Locations across Hyderabad and Bangalore</p>
          </div>
          <div className="bg-black neon-cyan neon-border rounded-xl p-6 neon-box-shadow">
            <h3 className="font-semibold neon-cyan neon-glow mb-2">7,000+ Placements</h3>
            <p className="neon-cyan opacity-80 text-sm">Strong industry connections and career support</p>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-8 text-center">
          <p className="neon-green neon-glow">
            Need immediate assistance? Call us at{' '}
            <a href="tel:+918885556611" className="neon-pink neon-glow hover:neon-box-shadow transition-all">
              +91 888 555 6611
            </a>{' '}
            or email{' '}
            <a href="mailto:info@tapasyaedu.com" className="neon-pink neon-glow hover:neon-box-shadow transition-all">
              info@tapasyaedu.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}