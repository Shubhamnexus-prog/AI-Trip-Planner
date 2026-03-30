import { useState, useRef, useEffect } from 'react';
import { Send, X, MessageCircle, Bot, User, Loader } from 'lucide-react';
import { chatWithAI } from '../services/gemini';

export default function AIChatPanel({ isOpen, onClose, tripContext }) {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: `Hey there! 👋 I'm your TripGenius AI assistant. ${tripContext?.destination ? `I see you're planning a trip to ${tripContext.destination}! ` : ''}Ask me anything about travel — tips, packing advice, local cuisine, safety, you name it!`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  async function handleSend(e) {
    e?.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const reply = await chatWithAI(userMsg, tripContext);
      setMessages((prev) => [...prev, { role: 'ai', text: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: 'Sorry, I encountered an error. Please check your Gemini API key and try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 200,
            animation: 'fadeIn 0.2s ease',
          }}
        />
      )}

      {/* Chat Panel */}
      <div
        style={{
          position: 'fixed',
          right: isOpen ? 0 : '-420px',
          top: 0,
          bottom: 0,
          width: '400px',
          maxWidth: '100vw',
          zIndex: 201,
          display: 'flex',
          flexDirection: 'column',
          background: 'var(--surface-900)',
          borderLeft: '1px solid var(--glass-border)',
          transition: 'right 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: isOpen ? '-8px 0 32px rgba(0, 0, 0, 0.5)' : 'none',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '18px 20px',
          borderBottom: '1px solid var(--glass-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, var(--primary-500), #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <MessageCircle size={18} color="white" />
            </div>
            <div>
              <p className="font-display" style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                TripGenius AI
              </p>
              <p style={{ fontSize: '0.72rem', color: 'var(--success-400)' }}>● Online</p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'var(--surface-700)',
              border: '1px solid var(--glass-border)',
              borderRadius: '8px',
              padding: '6px',
              cursor: 'pointer',
              color: 'var(--text-secondary)',
              transition: 'all 0.2s',
            }}
            id="close-chat"
          >
            <X size={18} />
          </button>
        </div>

        {/* Messages */}
        <div style={{
          flex: 1,
          overflow: 'auto',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: '10px',
                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                animation: `fadeInUp 0.3s ${i * 50}ms both`,
              }}
            >
              {msg.role === 'ai' && (
                <div style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, var(--primary-600), #8b5cf6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Bot size={16} color="white" />
                </div>
              )}
              <div style={{
                maxWidth: '75%',
                padding: '12px 16px',
                borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                background: msg.role === 'user'
                  ? 'linear-gradient(135deg, var(--primary-600), #7c3aed)'
                  : 'var(--surface-700)',
                color: 'var(--text-primary)',
                fontSize: '0.88rem',
                lineHeight: 1.6,
                border: msg.role === 'user' ? 'none' : '1px solid var(--glass-border)',
              }}>
                {msg.text}
              </div>
              {msg.role === 'user' && (
                <div style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '8px',
                  background: 'var(--surface-600)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <User size={16} color="var(--text-secondary)" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <div style={{
                width: '30px',
                height: '30px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, var(--primary-600), #8b5cf6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Bot size={16} color="white" />
              </div>
              <div style={{
                padding: '12px 18px',
                borderRadius: '14px 14px 14px 4px',
                background: 'var(--surface-700)',
                border: '1px solid var(--glass-border)',
                display: 'flex',
                gap: '4px',
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)', animation: 'float 1s ease-in-out infinite' }} />
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)', animation: 'float 1s 0.15s ease-in-out infinite' }} />
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)', animation: 'float 1s 0.3s ease-in-out infinite' }} />
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSend}
          style={{
            padding: '14px 16px',
            borderTop: '1px solid var(--glass-border)',
            display: 'flex',
            gap: '10px',
          }}
        >
          <input
            ref={inputRef}
            className="input-field"
            type="text"
            placeholder="Ask about your trip..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            id="chat-input"
            style={{ flex: 1 }}
          />
          <button
            type="submit"
            className="btn-primary"
            disabled={loading || !input.trim()}
            style={{
              padding: '10px 14px',
              opacity: loading || !input.trim() ? 0.5 : 1,
            }}
            id="chat-send"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </>
  );
}
