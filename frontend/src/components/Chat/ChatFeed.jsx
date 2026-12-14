import { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import MessageBubble from './MessageBubble.jsx';

const ChatFeed = ({ messages }) => {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        overflowY: 'auto',
        pr: '12px',
        mb: '20px',
        width: '100%',
        '&::-webkit-scrollbar': { width: 6 },
        '&::-webkit-scrollbar-thumb': { bgcolor: '#cbd5e1', borderRadius: '4px' },
        '&::-webkit-scrollbar-track': { bgcolor: 'transparent' },
      }}
    >
      {messages.map((m) => (
        <MessageBubble key={m.id} {...m} />
      ))}
      <div ref={endRef} />
    </Box>
  );
};

export default ChatFeed;
