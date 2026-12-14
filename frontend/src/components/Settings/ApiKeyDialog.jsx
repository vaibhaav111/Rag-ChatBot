import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { testAuth } from '../../api/endpoints.js';

const ApiKeyDialog = ({ open, onClose, token, onSaveToken }) => {
  const [value, setValue] = useState(token || '');
  const [testState, setTestState] = useState({ status: 'idle', message: '' });

  useEffect(() => {
    if (open) {
      setValue(token || '');
      setTestState({ status: 'idle', message: '' });
    }
  }, [open, token]);

  const handleSave = () => {
    onSaveToken(value.trim());
    onClose();
  };

  const handleTest = async () => {
    // Save first so the interceptor picks up the latest token for this request.
    onSaveToken(value.trim());
    setTestState({ status: 'loading', message: '' });
    try {
      await testAuth();
      setTestState({ status: 'success', message: 'Token is valid — you are authenticated.' });
    } catch (err) {
      setTestState({
        status: 'error',
        message: err.friendlyMessage || 'Authentication failed.',
      });
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        API Connection
        <IconButton onClick={onClose} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
          Paste the API key used to authorize requests to your backend.
          The key is stored only in this browser's local storage.
        </Typography>
        <TextField
          fullWidth
          label="API Key"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Paste your API key here"
          size="small"
        />
        {testState.status === 'success' && (
          <Alert severity="success" sx={{ mt: 2 }}>
            {testState.message}
          </Alert>
        )}
        {testState.status === 'error' && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {testState.message}
          </Alert>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Box sx={{ flex: 1 }}>
          <Button
            onClick={handleTest}
            disabled={testState.status === 'loading' || !value.trim()}
            size="small"
            startIcon={testState.status === 'loading' ? <CircularProgress size={14} /> : null}
          >
            {testState.status === 'loading' ? 'Testing…' : 'Test Connection'}
          </Button>
        </Box>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button onClick={handleSave} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ApiKeyDialog;
