import { useRef, useState } from 'react';
import { Box, CircularProgress, LinearProgress, Typography } from '@mui/material';
import UploadIcon from '@mui/icons-material/Upload';
import { toast } from 'react-toastify';
import { uploadDocuments } from '../../api/endpoints.js';

const UploadPage = ({ onUploaded }) => {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState(null); // { text, color }

  const handlePick = () => fileInputRef.current?.click();

  const handleChange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setProgress(0);
    setStatus(null);
    try {
      const res = await uploadDocuments(files, (evt) => {
        if (evt.total) setProgress(Math.round((evt.loaded / evt.total) * 100));
      });
      const data = res.data || {};
      const uploaded = data.documents && data.documents.length
        ? data.documents
        : files.map((f) => ({ filename: f.name }));

      const normalized = uploaded.map((d, i) => ({
        id: d.document_id || d.id || `f${Date.now()}${i}`,
        name: d.filename || d.name || files[i]?.name || 'Untitled document',
        size: files[i]?.size || 0,
      }));

      onUploaded && onUploaded(normalized);
      setStatus({ text: `✅ ${files.length} file(s) uploaded successfully!`, color: '#2e7d32' });
      toast.success(`${files.length} file(s) uploaded successfully!`);
    } catch (err) {
      const message = err.friendlyMessage || 'Upload failed.';
      setStatus({ text: `❌ ${message}`, color: '#b91c1c' });
      toast.error(message);
    } finally {
      setUploading(false);
      setProgress(0);
      e.target.value = '';
      setTimeout(() => setStatus(null), 4000);
    }
  };

  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: { xs: '20px', md: '30px 40px' },
        overflowY: 'auto',
        width: '100%',
      }}
    >
      <Typography sx={{ fontSize: '1.8rem', fontWeight: 800, color: '#09090b', mb: '8px' }}>
        📤 Upload Files
      </Typography>
      <Typography sx={{ color: 'custom.heroSubtitle', mb: '32px', fontSize: '0.95rem', fontWeight: 500 }}>
        Upload your documents to make them available for RAG retrieval.
      </Typography>

      <Box
        sx={{
          width: '100%',
          bgcolor: 'rgba(255,255,255,0.5)',
          backdropFilter: 'blur(4px)',
          borderRadius: '10px',
          padding: '24px 28px',
          border: '1px solid',
          borderColor: 'custom.cardBorder',
          boxShadow: '0 8px 20px rgba(0,0,0,0.02)',
        }}
      >
        <Box sx={{ fontSize: '1.1rem', fontWeight: 700, color: '#09090b', display: 'flex', alignItems: 'center', gap: '12px', mb: '16px' }}>
          <UploadIcon sx={{ fontSize: 20 }} /> Upload new files
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', mb: '20px' }}>
          <Box
            onClick={uploading ? undefined : handlePick}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              bgcolor: '#f1f1f4',
              padding: '6px 16px 6px 12px',
              borderRadius: '10px',
              border: '1px dashed #a1a1aa',
              cursor: uploading ? 'default' : 'pointer',
              opacity: uploading ? 0.7 : 1,
              transition: '0.2s',
              fontWeight: 500,
              '&:hover': { bgcolor: uploading ? '#f1f1f4' : '#e4e4e7' },
            }}
          >
            {uploading ? (
              <CircularProgress size={16} thickness={5} />
            ) : (
              <UploadIcon sx={{ fontSize: 16 }} />
            )}
            <span>{uploading ? 'Uploading…' : 'Choose files'}</span>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              hidden
              disabled={uploading}
              onChange={handleChange}
            />
          </Box>
          <Typography sx={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 500 }}>
            (PDF, DOCX, TXT)
          </Typography>
        </Box>

        {uploading && <LinearProgress variant="determinate" value={progress} sx={{ mb: 2, borderRadius: 1 }} />}

        {status && (
          <Typography sx={{ mt: 1, fontSize: '0.9rem', fontWeight: 500, color: status.color }}>
            {status.text}
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default UploadPage;
