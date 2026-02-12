import React, { useState, useEffect } from 'react';
import { MessageSquare, Search, Send, Paperclip, Clock } from 'lucide-react';

const baseURL = import.meta.env.VITE_B_END;

const MessagesView = () => {
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const getToken = () => localStorage.getItem('usertoken');

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const response = await fetch(`${baseURL}/student/messages`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      if (data.success) setMessages(data.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedMessage) return;

    const token = getToken();
    if (!token) return;

    try {
      const response = await fetch(`${baseURL}/student/messages/${selectedMessage._id}/reply`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          content: newMessage
        })
      });

      if (response.ok) {
        setNewMessage('');
        fetchMessages(); // Refresh messages
      }
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  if (loading) {
    return (
      <div className="sd-loading">
        <div className="sd-spinner" />
        <p>Loading messages...</p>
      </div>
    );
  }

  return (
    <div className="sd-section">
      <div className="sd-header-row">
        <h2>Messages</h2>
        <div className="sd-actions">
          <div className="sd-search">
            <Search size={16} />
            <input placeholder="Search messages..." />
          </div>
        </div>
      </div>

      <div className="sd-messages-layout">
        {/* Messages List */}
        <div className="sd-messages-sidebar">
          <div className="sd-messages-list">
            {messages.map(message => (
              <div
                key={message._id}
                className={`sd-message-preview ${selectedMessage?._id === message._id ? 'active' : ''} ${!message.read ? 'unread' : ''}`}
                onClick={() => setSelectedMessage(message)}
              >
                <div className="sd-message-header">
                  <div className="sd-message-sender">{message.sender}</div>
                  <div className="sd-message-time">
                    <Clock size={12} />
                    {new Date(message.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="sd-message-subject">{message.subject}</div>
                <div className="sd-message-preview-text">{message.preview}</div>
                {!message.read && <div className="sd-unread-dot" />}
              </div>
            ))}
          </div>
        </div>

        {/* Message Content */}
        <div className="sd-messages-content">
          {selectedMessage ? (
            <>
              <div className="sd-message-detail">
                <div className="sd-message-detail-header">
                  <div>
                    <h3>{selectedMessage.subject}</h3>
                    <div className="sd-message-meta">
                      <span>From: {selectedMessage.sender}</span>
                      <span>To: {selectedMessage.recipient}</span>
                      <span>Date: {new Date(selectedMessage.createdAt).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="sd-message-body">
                  {selectedMessage.content}
                </div>

                {selectedMessage.attachments && selectedMessage.attachments.length > 0 && (
                  <div className="sd-message-attachments">
                    <h4>Attachments</h4>
                    {selectedMessage.attachments.map((attachment, index) => (
                      <div key={index} className="sd-attachment">
                        <Paperclip size={14} />
                        <span>{attachment.name}</span>
                        <button className="sd-link">Download</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Reply Section */}
              <div className="sd-reply-section">
                <textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your reply..."
                  rows="4"
                />
                <div className="sd-reply-actions">
                  <button className="sd-btn">
                    <Paperclip size={16} />
                    Attach
                  </button>
                  <button className="sd-btn sd-btn-primary" onClick={sendMessage}>
                    <Send size={16} />
                    Send Reply
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="sd-empty-message">
              <MessageSquare size={48} />
              <p>Select a message to view</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagesView;