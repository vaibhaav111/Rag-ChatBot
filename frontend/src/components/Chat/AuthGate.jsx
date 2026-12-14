import { Box, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { DEMO_API_KEY } from '../../config/appInfo.js';

const AuthGate = ({ onOpenSettings }) => {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 460,
        mx: 'auto',
        mb: '20px',
        bgcolor: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(8px)',
        border: '1px solid',
        borderColor: 'custom.cardBorder',
        borderRadius: '12px',
        padding: '18px 22px',
        textAlign: 'center',
      }}
    >
      <LockOutlinedIcon sx={{ fontSize: 22, color: 'custom.accentGreenStrong', mb: 0.5 }} />
      <Typography sx={{ fontSize: '0.9rem', fontWeight: 700, color: '#09090b', mb: 0.5 }}>
        Authenticate to start chatting
      </Typography>
      <Typography sx={{ fontSize: '0.8rem', color: 'custom.heroSubtitle', mb: 1.5 }}>
        Paste the API key below into Settings to connect to the backend.
      </Typography>

      <Box
        sx={{
          bgcolor: 'custom.errorPill',
          borderRadius: '8px',
          padding: '10px 12px',
          fontFamily: 'monospace',
          fontSize: '0.75rem',
          fontWeight: 600,
          color: 'custom.errorInk',
          wordBreak: 'break-all',
          mb: 1.5,
        }}
      >
        {DEMO_API_KEY}
      </Box>

      <Box
        component="button"
        onClick={onOpenSettings}
        sx={{
          border: 'none',
          bgcolor: 'custom.accentGreenStrong',
          color: '#fff',
          fontSize: '0.8rem',
          fontWeight: 700,
          padding: '9px 20px',
          borderRadius: '8px',
          cursor: 'pointer',
          fontFamily: 'inherit',
          transition: 'background 0.2s',
          '&:hover': { bgcolor: 'custom.accentGreenStrongHover' },
        }}
      >
        Open Settings
      </Box>
    </Box>
  );
};

export default AuthGate;
