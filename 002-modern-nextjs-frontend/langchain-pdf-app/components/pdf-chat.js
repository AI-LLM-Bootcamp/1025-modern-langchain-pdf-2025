import { useState } from 'react';
import Image from 'next/image';
import styles from '../styles/pdf-chat.module.css';

export default function PDFChat({ pdf, isVisible, onClose }) {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim() || isLoading) return;

    const userMessage = { type: 'user', content: question };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pdfs/qa-pdf/${pdf.id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: question }),
      });

      if (response.ok) {
        const data = await response.json();
        const aiMessage = { 
          type: 'ai', 
          content: data.answer || data.result || 'I received your question but couldn\'t generate a response.'
        };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        const errorMessage = { 
          type: 'error', 
          content: 'Sorry, I encountered an error processing your question. Please try again.' 
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    } catch (error) {
      console.error('Error asking question:', error);
      const errorMessage = { 
        type: 'error', 
        content: 'Sorry, I couldn\'t connect to the server. Please check your connection and try again.' 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setQuestion('');
    }
  };

  if (!isVisible) return null;

  return (
    <div className={styles.chatOverlay}>
      <div className={styles.chatContainer}>
        <div className={styles.chatHeader}>
          <div className={styles.chatTitle}>
            <Image src="/chat-icon.svg" width="20" height="20" alt="Chat" />
            <h3>Ask questions about: {pdf.name}</h3>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles.messagesContainer}>
          {messages.length === 0 && (
            <div className={styles.welcomeMessage}>
              <p>👋 Hi! I can help you understand this PDF.</p>
              <p>Ask me anything about the content, and I'll provide answers based on the document.</p>
            </div>
          )}
          
          {messages.map((message, index) => (
            <div 
              key={index} 
              className={`${styles.message} ${styles[message.type]}`}
            >
              <div className={styles.messageContent}>
                {message.content}
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className={`${styles.message} ${styles.ai}`}>
              <div className={styles.messageContent}>
                <div className={styles.loadingDots}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <p>Analyzing the PDF and generating an answer...</p>
              </div>
            </div>
          )}
        </div>

        <form className={styles.chatForm} onSubmit={handleSubmit}>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask a question about this PDF..."
            className={styles.chatInput}
            disabled={isLoading}
          />
          <button 
            type="submit" 
            className={styles.sendBtn}
            disabled={isLoading || !question.trim()}
          >
            <Image src="/send-icon.svg" width="18" height="18" alt="Send" />
          </button>
        </form>
      </div>
    </div>
  );
}