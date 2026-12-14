import { Box, Button, IconButton, Tooltip, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DeleteSweepOutlinedIcon from '@mui/icons-material/DeleteSweepOutlined';

const STATUS_COLORS = {
  online: '#22c55e',
  offline: '#ef4444',
  checking: '#f59e0b',
};

const STATUS_LABELS = {
  online: 'Connected',
  offline: 'Disconnected',
  checking: 'Connecting…',
};

const TopBar = ({ onMenuClick, onClearChat, hasConversation, healthStatus = 'checking', title = 'RAG Chatbot' }) => {
  return (
    <Box
      component="header"
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: { xs: '14px 16px', sm: '16px 32px' },
        flexShrink: 0,
        bgcolor: 'rgba(255,255,255,0.3)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(228,228,231,0.3)',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconButton
          onClick={onMenuClick}
          sx={{ display: { xs: 'inline-flex', md: 'none' }, color: 'custom.textDark' }}
        >
          <MenuIcon />
        </IconButton>
        <Typography sx={{ fontSize: '1.2rem', fontWeight: 800, color: '#09090b' }}>
          {title}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title={STATUS_LABELS[healthStatus]}>
            <Box
              sx={{
                width: 10.50,
                height: 10.50,
                borderRadius: '50%',
                backgroundColor: STATUS_COLORS[healthStatus],
                boxShadow: `0 0 0 3px ${STATUS_COLORS[healthStatus]}22`,
              }}
            />
          </Tooltip>
          <Typography
            variant="caption"
            sx={{
              fontSize: '0.85rem',
              fontWeight: 900,
              color: STATUS_COLORS[healthStatus],
              display: { xs: 'none', sm: 'block' },
            }}
          >
            {STATUS_LABELS[healthStatus]}
          </Typography>
        </Box>

        {hasConversation && (
          <Button
            onClick={onClearChat}
            size="small"
            startIcon={<DeleteSweepOutlinedIcon sx={{ fontSize: 18 }} />}
            sx={{
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '0.8rem',
              color: 'custom.heroSubtitle',
              '&:hover': { bgcolor: 'rgba(0,0,0,0.04)' },
            }}
          >
            Clear Chat
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default TopBar;