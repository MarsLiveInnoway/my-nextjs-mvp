'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Generate session ID on mount
  useEffect(() => {
    setSessionId(`session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputValue,
          sessionId: sessionId,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to get response');
      }

      const data = await response.json();

      const botMessage: Message = {
        id: `bot_${Date.now()}`,
        text: data.response,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: `error_${Date.now()}`,
        text: `Error: ${error instanceof Error ? error.message : 'Failed to send message'}`,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setSessionId(`session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '900px',
        width: '100%',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - 40px)',
        backgroundColor: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 30px',
          borderBottom: '2px solid #E5E7EB',
          backgroundColor: '#4F46E5',
          color: 'white'
        }}>
          <h1 style={{
            fontSize: '1.8rem',
            fontWeight: 'bold',
            margin: '0 0 5px 0'
          }}>
            LangFlow Chat
          </h1>
          <p style={{
            fontSize: '0.9rem',
            margin: 0,
            opacity: 0.9
          }}>
            Session: {sessionId.substring(0, 20)}...
          </p>
        </div>

        {/* Messages Area */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '20px',
          backgroundColor: '#F9FAFB'
        }}>
          {messages.length === 0 ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              color: '#9CA3AF'
            }}>
              <div style={{
                fontSize: '3rem',
                marginBottom: '10px'
              }}>
                💬
              </div>
              <p style={{
                fontSize: '1.2rem',
                fontWeight: '600'
              }}>
                Start a conversation
              </p>
              <p style={{
                fontSize: '0.9rem'
              }}>
                Send a message to begin chatting with LangFlow
              </p>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <div
                  key={message.id}
                  style={{
                    display: 'flex',
                    justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                    marginBottom: '15px'
                  }}
                >
                  <div
                    style={{
                      maxWidth: '70%',
                      padding: '12px 18px',
                      borderRadius: '18px',
                      backgroundColor: message.sender === 'user' ? '#4F46E5' : '#FFFFFF',
                      color: message.sender === 'user' ? 'white' : '#1F2937',
                      boxShadow: message.sender === 'user'
                        ? '0 2px 8px rgba(79, 70, 229, 0.3)'
                        : '0 2px 8px rgba(0, 0, 0, 0.1)',
                      wordWrap: 'break-word'
                    }}
                  >
                    <div style={{
                      fontSize: '0.95rem',
                      lineHeight: '1.5'
                    }}>
                      {message.text}
                    </div>
                    <div style={{
                      fontSize: '0.7rem',
                      marginTop: '5px',
                      opacity: 0.7
                    }}>
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div style={{
                  display: 'flex',
                  justifyContent: 'flex-start',
                  marginBottom: '15px'
                }}>
                  <div style={{
                    padding: '12px 18px',
                    borderRadius: '18px',
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                  }}>
                    <div style={{
                      display: 'flex',
                      gap: '6px'
                    }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: '#9CA3AF',
                        animation: 'bounce 1.4s infinite ease-in-out both'
                      }} />
                      <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: '#9CA3AF',
                        animation: 'bounce 1.4s infinite ease-in-out both 0.16s'
                      }} />
                      <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: '#9CA3AF',
                        animation: 'bounce 1.4s infinite ease-in-out both 0.32s'
                      }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input Area */}
        <div style={{
          padding: '20px',
          borderTop: '2px solid #E5E7EB',
          backgroundColor: 'white'
        }}>
          <div style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '10px'
          }}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              disabled={isLoading}
              style={{
                flex: 1,
                padding: '12px 18px',
                fontSize: '1rem',
                border: '2px solid #E5E7EB',
                borderRadius: '12px',
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => e.target.style.borderColor = '#4F46E5'}
              onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !inputValue.trim()}
              style={{
                padding: '12px 30px',
                fontSize: '1rem',
                fontWeight: '600',
                backgroundColor: isLoading || !inputValue.trim() ? '#D1D5DB' : '#4F46E5',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: isLoading || !inputValue.trim() ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                boxShadow: '0 2px 8px rgba(79, 70, 229, 0.3)'
              }}
              onMouseOver={(e) => {
                if (!isLoading && inputValue.trim()) {
                  e.currentTarget.style.backgroundColor = '#4338CA'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = isLoading || !inputValue.trim() ? '#D1D5DB' : '#4F46E5'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              {isLoading ? 'Sending...' : 'Send'}
            </button>
          </div>
          <button
            onClick={handleClearChat}
            style={{
              padding: '8px 16px',
              fontSize: '0.85rem',
              fontWeight: '600',
              backgroundColor: 'transparent',
              color: '#DC2626',
              border: '1px solid #DC2626',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#DC2626'
              e.currentTarget.style.color = 'white'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.color = '#DC2626'
            }}
          >
            Clear Chat
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
          }
          40% {
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  )
}
