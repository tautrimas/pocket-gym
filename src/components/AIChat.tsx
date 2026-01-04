import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Session, Template } from '../types';
import { OpenAIService } from '../services/openai';
import { generateId } from '../utils/helpers';

interface AIChatProps {
  context?: { type: 'session' | 'template' | 'general'; data?: Session | Template };
  onApplyDiff?: (diff: any) => void;
}

export const AIChat: React.FC<AIChatProps> = ({ context, onApplyDiff }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const openAIService = useRef(new OpenAIService());

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const response = await openAIService.current.sendMessage(
        [...messages, userMessage],
        context
      );

      const assistantMessage: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: response,
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="empty-state">
            <h3>AI Assistant</h3>
            <p>
              Ask me to help you modify your workout, suggest exercises, or create new training
              programs!
            </p>
            {!context && (
              <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#888' }}>
                Quick examples:
                <ul style={{ textAlign: 'left', marginTop: '0.5rem' }}>
                  <li>Create a 3-day push/pull/legs program</li>
                  <li>Replace wheel rollout with alternative core exercise</li>
                  <li>Add 2 more exercises for chest</li>
                </ul>
              </div>
            )}
          </div>
        )}
        {messages.map(message => (
          <div key={message.id} className={`chat-message ${message.role}`}>
            {message.content}
          </div>
        ))}
        {loading && (
          <div className="chat-message assistant">
            <em>Thinking...</em>
          </div>
        )}
        {error && (
          <div className="chat-message assistant" style={{ color: '#e74c3c' }}>
            Error: {error}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="chat-input-container">
        <textarea
          className="chat-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask the AI assistant..."
          rows={2}
          disabled={loading}
        />
        <button className="btn btn-primary" onClick={handleSend} disabled={loading || !input.trim()}>
          Send
        </button>
      </div>
    </div>
  );
};
