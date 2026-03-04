import React, { useState } from 'react';

const Message = () => {
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message) return;
    setSent(true);
    setTimeout(() => setSent(false), 2000);
  };

  return (
    <div>
      <h2>Message</h2>
      <form onSubmit={handleSubmit}>
        <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Type your message..." />
        <button type="submit">Send</button>
      </form>
      {sent && <div>Message sent!</div>}
    </div>
  );
};

export default Message;
