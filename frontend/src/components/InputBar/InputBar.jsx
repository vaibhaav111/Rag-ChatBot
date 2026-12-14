import { useState } from 'react';
import { Box, CircularProgress, IconButton, InputBase } from '@mui/material';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import MicIcon from '@mui/icons-material/Mic';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const InputBar = ({ onSubmit, onAttachClick, disabled, value, onChange }) => {
  const [internalValue, setInternalValue] = useState('');
  const text = value !== undefined ? value : internalValue;
  const setText = onChange || setInternalValue;

  const handleSubmit = () => {
    if (!text.trim() || disabled) return;
    onSubmit && onSubmit(text.trim());
    setText('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <Box
      sx={{
        width: '100%',
        bgcolor: 'custom.inputBarBg',
        backdropFilter: 'blur(10px)',
        borderRadius: '10px',
        padding: '8px 12px 8px 16px',
        display: 'flex',
        alignItems: 'center',
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        flexShrink: 0,
        border: '1px solid rgba(228,228,231,0.5)',
      }}
    >
      <IconButton
        onClick={onAttachClick}
        sx={{
          bgcolor: 'custom.inputLeftIconBg',
          color: '#fff',
          width: 38,
          height: 38,
          borderRadius: '10px',
          mr: '12px',
          flexShrink: 0,
          '&:hover': { bgcolor: 'custom.inputLeftIconBgHover' },
        }}
      >
        <AttachFileIcon sx={{ fontSize: 18 }} />
      </IconButton>

      <InputBase
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Type your message here..."
        disabled={disabled}
        sx={{
          flex: 1,
          fontSize: '1rem',
          fontWeight: 500,
          color: '#18181b',
          padding: '8px 0',
          '& .MuiInputBase-input::placeholder': {
            color: 'custom.placeholderColor',
            fontWeight: 400,
            opacity: 1,
          },
        }}
      />

      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <IconButton
          sx={{
            color: 'custom.placeholderColor',
            width: 38,
            height: 38,
            borderRadius: '10px',
            '&:hover': { color: '#09090b' },
          }}
        >
          <MicIcon sx={{ fontSize: 18 }} />
        </IconButton>
        <IconButton
          onClick={handleSubmit}
          disabled={disabled}
          sx={{
            bgcolor: 'custom.accentGreen',
            width: 40,
            height: 40,
            borderRadius: '10px',
            color: '#09090b',
            '&:hover': { bgcolor: 'custom.accentGreenHover' },
            '&.Mui-disabled': { bgcolor: '#e4e4e7', color: '#a1a1aa' },
          }}
        >
          {disabled ? (
            <CircularProgress size={16} thickness={5} sx={{ color: 'inherit' }} />
          ) : (
            <ArrowForwardIcon sx={{ fontSize: 18 }} />
          )}
        </IconButton>
      </Box>
    </Box>
  );
};

export default InputBar;
