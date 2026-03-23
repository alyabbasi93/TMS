import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'model',
      content: "Hi! I'm your AI Strategist. I can help you write AI video scripts, draft cold emails for your web dev services, or break down complex app development tasks. What are we working on today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      // Format previous messages for context (simple string concatenation for this example)
      const context = messages.map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\n');
      const prompt = `Context of conversation so far:\n${context}\n\nUser: ${userMsg}\n\nAssistant:`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
        config: {
          systemInstruction: "You are an expert IT consultant, app developer, and digital marketing strategist. Your goal is to help a freelancer/agency owner manage their business. Provide highly actionable, specific advice on app development, web development, and specifically how to use AI Video for marketing. Format your responses cleanly with markdown. Keep responses concise but highly valuable."
        }
      });

      if (response.text) {
        setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', content: response.text! }]);
      }
    } catch (error) {
      console.error("Error generating content:", error);
      setMessages(prev => [...prev, { 
        id: Date.now().toString(), 
        role: 'model', 
        content: "Sorry, I encountered an error connecting to the AI. Please ensure your GEMINI_API_KEY is set correctly." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestions = [
    "Write a 30-sec AI video script to sell my web dev services.",
    "How should I price a custom React Native app?",
    "Give me a cold email template to pitch local businesses."
  ];

  return (
    <div className="h-full flex flex-col bg-white rounded-3xl shadow-sm border border-zinc-200 overflow-hidden">
      {/* Header */}
      <div className="bg-zinc-950 p-6 text-white flex items-center gap-4">
        <div className="bg-indigo-500 p-3 rounded-xl">
          <Bot size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold">AI Strategist</h2>
          <p className="text-zinc-400 text-sm">Powered by Gemini 3.1 Pro</p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-zinc-50/50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === 'user' ? 'bg-indigo-100 text-indigo-600' : 'bg-zinc-900 text-white'
            }`}>
              {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
            </div>
            <div className={`max-w-[80%] rounded-2xl p-5 ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-white border border-zinc-200 text-zinc-800 rounded-tl-none shadow-sm'
            }`}>
              <div className="prose prose-sm max-w-none whitespace-pre-wrap">
                {msg.content}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4">
             <div className="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center shrink-0">
              <Bot size={20} />
            </div>
            <div className="bg-white border border-zinc-200 rounded-2xl rounded-tl-none p-5 flex items-center gap-3 shadow-sm">
              <Loader2 size={18} className="animate-spin text-indigo-600" />
              <span className="text-zinc-500 text-sm font-medium">Strategizing...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length === 1 && (
        <div className="px-6 pb-4 flex flex-wrap gap-2">
          {suggestions.map((sug, i) => (
            <button 
              key={i}
              onClick={() => setInput(sug)}
              className="text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-2 rounded-full hover:bg-indigo-100 transition-colors flex items-center gap-1.5"
            >
              <Sparkles size={12} />
              {sug}
            </button>
          ))}
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-zinc-200">
        <div className="flex items-end gap-2 bg-zinc-50 border border-zinc-200 rounded-2xl p-2 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-all">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask for marketing advice, video scripts, or dev help..."
            className="flex-1 max-h-32 min-h-[44px] bg-transparent border-none focus:ring-0 resize-none p-2 text-zinc-800 outline-none"
            rows={1}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0 mb-0.5 mr-0.5"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-center text-[10px] text-zinc-400 mt-2">
          AI can make mistakes. Verify important technical or marketing advice.
        </p>
      </div>
    </div>
  );
}
