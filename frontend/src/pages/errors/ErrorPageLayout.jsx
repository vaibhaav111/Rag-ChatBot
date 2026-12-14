import { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import AmbientBackground from '../../components/Ambient/AmbientBackground.jsx';
import { APP_NAME, TECH_STACK } from '../../config/appInfo.js';

const fadeUp = (delay) => ({
  opacity: 0,
  animation: `fadeUp 0.6s ease forwards ${delay}s`,
});

const ErrorPageLayout = ({ code, badgeText, title, message, ctaText = 'Return to chat', ctaTo = '/chat' }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = `${code} · ${badgeText} | ${APP_NAME}`;
  }, [code, badgeText]);

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        bgcolor: 'custom.errorBg',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        px: 2.5,
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
        '@keyframes fadeUp': {
          from: { opacity: 0, transform: 'translateY(16px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        '@keyframes fadeDown': {
          from: { opacity: 0, transform: 'translateY(-12px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        '@keyframes pulseGlow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(204,255,0,0)' },
          '50%': { boxShadow: '0 0 0 8px rgba(204,255,0,0.12)' },
        },
        '@keyframes blink': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.25 },
        },
        '@keyframes shimmer': {
          '0%': { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      }}
    >
      <AmbientBackground />

      <Typography
        component={Link}
        to="/chat"
        sx={{
          position: 'absolute',
          top: { xs: 20, md: 32 },
          left: { xs: 20, md: 40 },
          zIndex: 3,
          fontWeight: 800,
          fontSize: { xs: 14, md: 16 },
          letterSpacing: '1.5px',
          color: 'custom.errorInk',
          textDecoration: 'none',
          opacity: 0,
          animation: 'fadeDown 0.6s ease forwards 0.1s',
        }}
      >
        {APP_NAME}
      </Typography>

      <Box
        sx={{
          position: 'absolute',
          top: { xs: 20, md: 32 },
          right: { xs: 20, md: 40 },
          zIndex: 3,
          fontSize: { xs: 12, md: 14 },
          fontWeight: 700,
          letterSpacing: '0.5px',
          color: 'custom.errorInk',
          opacity: 0,
          animation: 'fadeDown 0.6s ease forwards 0.2s',
        }}
      >
        Built by <Box component="span" sx={{ color: '#060f00bc', fontWeight: 800 }}>Vaibhav</Box>
      </Box>

      <Box sx={{ position: 'relative', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box
          sx={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'custom.errorInk',
            bgcolor: 'custom.errorLime',
            padding: '8px 18px',
            borderRadius: '6px',
            mb: '28px',
            ...fadeUp(0.15),
            animation: 'fadeUp 0.6s ease forwards 0.15s, pulseGlow 2.6s ease-in-out infinite 1s',
          }}
        >
          <Box
            component="span"
            sx={{
              display: 'inline-block',
              width: 6,
              height: 6,
              borderRadius: '50%',
              bgcolor: 'custom.errorInk',
              mr: 1,
              animation: 'blink 1.4s ease-in-out infinite',
            }}
          />
          {badgeText}
        </Box>

        <Typography
          sx={{
            fontSize: 'clamp(90px, 14vw, 180px)',
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: '-4px',
            color: 'custom.errorInk',
            mb: '20px',
            background: 'linear-gradient(120deg, #0c0d0e 40%, #3a3f2e 60%, #0c0d0e 80%)',
            backgroundSize: '200% auto',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            ...fadeUp(0.25),
            animation: 'fadeUp 0.7s ease forwards 0.25s, shimmer 5s linear infinite 1s',
          }}
        >
          {code}
        </Typography>

        <Typography
          sx={{
            fontSize: 'clamp(18px, 2vw, 26px)',
            fontWeight: 700,
            color: 'custom.errorInk',
            mb: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            ...fadeUp(0.35),
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 500,
            color: 'custom.errorMuted',
            mb: '40px',
            maxWidth: 480,
            lineHeight: 1.6,
            ...fadeUp(0.45),
          }}
        >
          {message}
        </Typography>

        <Box
          component={Link}
          to={ctaTo}
          sx={{
            display: 'inline-block',
            bgcolor: 'custom.errorInk',
            color: '#ffffff',
            textDecoration: 'none',
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.3px',
            padding: '14px 34px',
            borderRadius: '10px',
            transition: 'all 0.2s ease',
            ...fadeUp(0.55),
            '&:hover': {
              bgcolor: '#22252a',
              transform: 'translateY(-2px)',
              boxShadow: '0 10px 24px rgba(0,0,0,0.18)',
            },
          }}
        >
          {ctaText}
        </Box>

        <Box
          sx={{
            mt: '28px',
            display: 'flex',
            alignItems: 'center',
            bgcolor: 'custom.errorPill',
            borderRadius: '30px',
            padding: '10px 18px',
            width: 320,
            maxWidth: '90vw',
            gap: '10px',
            transition: 'background-color 0.2s, box-shadow 0.2s',
            ...fadeUp(0.65),
            '&:focus-within': {
              bgcolor: '#ffffff',
              boxShadow: '0 0 0 2px rgba(0,0,0,0.08)',
            },
          }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" stroke="#6c727f" strokeWidth="2.5" fill="none">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <Box
            component="input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the knowledge base…"
            sx={{
              border: 'none',
              background: 'transparent',
              outline: 'none',
              fontSize: 13,
              color: 'custom.errorInk',
              width: '100%',
              fontWeight: 500,
              fontFamily: 'inherit',
              '&::placeholder': { color: '#9ea4b0' },
            }}
          />
        </Box>
      </Box>

      <Box
        sx={{
          position: 'absolute',
          bottom: { xs: 18, md: 28 },
          left: { xs: 20, md: 40 },
          right: { xs: 20, md: 40 },
          zIndex: 3,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: { xs: '6px', md: 0 },
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: 'space-between',
          color: 'custom.errorMuted',
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          ...fadeUp(0.75),
        }}
      >
        <span>{TECH_STACK}</span>
        <span>{APP_NAME}</span>
      </Box>
    </Box>
  );
};

export default ErrorPageLayout;
