// import { Box, Chip, CircularProgress, Typography } from '@mui/material';

// const MessageBubble = ({ role, content, sources, loading, error }) => {
//   const isUser = role === 'user';

//   return (
//     <Box
//       sx={{
//         display: 'flex',
//         gap: '12px',
//         maxWidth: '80%',
//         alignSelf: isUser ? 'flex-end' : 'flex-start',
//         flexDirection: isUser ? 'row-reverse' : 'row',
//       }}
//     >
//       <Box
//         sx={{
//           width: 36,
//           height: 36,
//           borderRadius: '50%',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           flexShrink: 0,
//           fontSize: '0.85rem',
//           fontWeight: 700,
//           bgcolor: isUser ? 'custom.accentGreenStrong' : '#e4e4e7',
//           color: isUser ? '#fff' : '#09090b',
//         }}
//       >
//         {isUser ? 'U' : 'Q'}
//       </Box>

//       <Box
//         sx={{
//           bgcolor: isUser ? 'custom.accentGreenStrong' : 'rgba(255,255,255,0.9)',
//           backdropFilter: 'blur(8px)',
//           padding: '14px 20px',
//           borderRadius: '10px',
//           border: '1px solid',
//           borderColor: isUser ? 'custom.accentGreenStrong' : 'custom.cardBorder',
//           fontSize: '0.95rem',
//           fontWeight: 500,
//           lineHeight: 1.6,
//           color: isUser ? '#fff' : '#09090b',
//           boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
//           wordBreak: 'break-word',
//         }}
//       >
//         {loading ? (
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <CircularProgress size={14} thickness={5} sx={{ color: 'inherit' }} />
//             <Typography sx={{ fontSize: 'inherit', fontWeight: 'inherit' }}>Thinking…</Typography>
//           </Box>
//         ) : (
//           <Typography sx={{ fontSize: 'inherit', fontWeight: 'inherit', whiteSpace: 'pre-wrap', lineHeight: 'inherit' }}>
//             {content}
//           </Typography>
//         )}

//         {error && (
//           <Typography sx={{ fontSize: '0.8rem', color: '#fca5a5', mt: 0.5 }}>
//             {error}
//           </Typography>
//         )}

//         {!!sources?.length && (
//           <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
//             {sources.map((src, i) => (
//               <Chip
//                 key={i}
//                 size="small"
//                 label={typeof src === 'string' ? src : src.title || src.document_id || `Source ${i + 1}`}
//                 sx={{ fontSize: 11, height: 20 }}
//               />
//             ))}
//           </Box>
//         )}
//       </Box>
//     </Box>
//   );
// };

// export default MessageBubble;




import { Box, Chip, CircularProgress, Typography } from '@mui/material';

const MessageBubble = ({ role, content, sources, loading, error }) => {
  const isUser = role === 'user';

  return (
    <Box
      sx={{
        display: 'flex',
        gap: '12px',
        maxWidth: '80%',
        alignSelf: isUser ? 'flex-end' : 'flex-start',
        flexDirection: isUser ? 'row-reverse' : 'row',
      }}
    >
      <Box
        sx={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          fontSize: '0.85rem',
          fontWeight: 700,
          bgcolor: isUser ? 'custom.accentGreenStrong' : '#e4e4e7',
          color: isUser ? '#fff' : '#09090b',
        }}
      >
        {isUser ? 'U' : 'Q'}
      </Box>

      <Box
        sx={{
          bgcolor: isUser ? 'custom.accentGreenStrong' : 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(8px)',
          padding: '14px 20px',
          borderRadius: '10px',
          border: '1px solid',
          borderColor: isUser ? 'custom.accentGreenStrong' : 'custom.cardBorder',
          fontSize: '0.95rem',
          fontWeight: 500,
          lineHeight: 1.6,
          color: isUser ? '#fff' : '#09090b',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
          wordBreak: 'break-word',
        }}
      >
        {loading ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CircularProgress size={14} thickness={5} sx={{ color: 'inherit' }} />
            <Typography sx={{ fontSize: 'inherit', fontWeight: 'inherit' }}>Thinking…</Typography>
          </Box>
        ) : (
          <Typography sx={{ fontSize: 'inherit', fontWeight: 'inherit', whiteSpace: 'pre-wrap', lineHeight: 'inherit' }}>
            {content}
          </Typography>
        )}

        {error && (
          <Typography sx={{ fontSize: '0.8rem', color: '#fca5a5', mt: 0.5 }}>
            {error}
          </Typography>
        )}

        {!!sources?.length && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
            {sources.map((src, i) => (
              <Chip
                key={i}
                size="small"
                label={
                  typeof src === 'string'
                    ? src
                    : src.title || src.metadata?.filename || src.document_id || `Source ${i + 1}`
                }
                sx={{ fontSize: 11, height: 20 }}
              />
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default MessageBubble;