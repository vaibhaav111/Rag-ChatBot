// import { Box, Typography } from '@mui/material';
// import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';

// const cards = [
//   {
//     id: 'who-are-you',
//     title: 'Who are you?',
//     description: 'Learn what this assistant is and what it was built to do.',
//     prompt: 'Who are you?',
//   },
//   {
//     id: 'who-developed-you',
//     title: 'Who developed you?',
//     description: 'Find out who built and trained this chatbot.',
//     prompt: 'Who developed you?',
//   },
//   {
//     id: 'what-can-you-do',
//     title: 'What can you help with?',
//     description: 'See the kinds of questions and tasks this assistant can handle.',
//     prompt: 'What can you help me with?',
//   },
//   {
//     id: 'how-rag-works',
//     title: 'How do you use my files?',
//     description: 'Understand how retrieval-augmented generation works here.',
//     prompt: 'How do you use the files I upload to answer questions?',
//   },
// ];

// const FlowerLogo = () => {
//   return (
//     <Box sx={{ width: 48, height: 48, mb: 3 }}>
//       <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px', width: '100%', height: '100%' }}>
//         {Array.from({ length: 9 }).map((_, i) => (
//           <Box
//             key={i}
//             sx={{
//               bgcolor: i === 4 ? 'transparent' : '#000',
//               borderRadius: '50%',
//             }}
//           />
//         ))}
//       </Box>
//     </Box>
//   );
// };

// const WelcomeSection = ({ onPromptSelect }) => {
//   return (
//     <Box
//       sx={{
//         flex: 1,
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//         justifyContent: 'center',
//         width: '100%',
//         pb: '60px',
//       }}
//     >
//       <FlowerLogo />

//       <Typography
//         component="h1"
//         sx={{
//           fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.5rem' },
//           fontWeight: 800,
//           color: '#09090b',
//           mb: '12px',
//           textAlign: 'center',
//         }}
//       >
//         How can we{' '}
//         <Box component="span" sx={{ color: 'custom.accentGreenStrong' }}>
//           assist
//         </Box>{' '}
//         you today?
//       </Typography>

//       <Typography
//         sx={{
//           color: 'custom.heroSubtitle',
//           textAlign: 'center',
//           maxWidth: 540,
//           fontSize: '0.95rem',
//           fontWeight: 500,
//           lineHeight: 1.6,
//           mb: '48px',
//           px: 2,
//         }}
//       >
//         I'm your RAG-powered assistant. Ask me about myself, or upload documents and ask
//         questions grounded in your own files.
//       </Typography>

//       <Box
//         sx={{
//           display: 'grid',
//           gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
//           gap: '15px',
//           width: '100%',
//           maxWidth: 900,
//           px: { xs: 2, md: 0 },
//         }}
//       >
//         {cards.map((card) => (
//           <Box
//             key={card.id}
//             onClick={() => onPromptSelect(card.prompt)}
//             sx={{
//               bgcolor: 'rgba(255, 255, 255, 0.7)',
//               backdropFilter: 'blur(10px)',
//               // border: '1px solid #22c55e',
//               border: '1px solid #22c55e',
//               borderColor: 'custom.cardBorder',
//               borderRadius: '10px',
//               padding: '20px',
//               display: 'flex',
//               flexDirection: 'column',
//               justifyContent: 'space-between',
//               height: 114,
//               cursor: 'pointer',
//               transition: 'all 0.2s ease',
//               '&:hover': {
//                 boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
//                 borderColor: 'custom.cardBorderHover',
//                 transform: 'translateY(-2px)',
//               },
//             }}
//           >
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//               <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: 'custom.cardTitle', lineHeight: 1.2, maxWidth: '80%' }}>
//                 {card.title}
//               </Typography>
//               <Box
//                 sx={{
//                   border: '1px solid #e2e8f0',
//                   borderRadius: '50%',
//                   width: 28,
//                   height: 28,
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: '#64748b',
//                   bgcolor: '#fff',
//                   flexShrink: 0,
//                 }}
//               >
//                 <ArrowOutwardIcon sx={{ fontSize: 16 }} />
//               </Box>
//             </Box>
//             <Typography sx={{ fontSize: '0.75rem', fontWeight: 500, color: 'custom.cardDesc', lineHeight: 1.3 }}>
//               {card.description}
//             </Typography>
//           </Box>
//         ))}
//       </Box>
//     </Box>
//   );
// };

// export default WelcomeSection;



import { Box, Typography } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';

const cards = [
  {
    id: 'who-are-you',
    title: 'Who are you?',
    description: 'Learn what this assistant is and what it was built to do.',
    prompt: 'Who are you?',
  },
  {
    id: 'who-developed-you',
    title: 'Who developed you?',
    description: 'Find out who built and trained this chatbot.',
    prompt: 'Who developed you?',
  },
  {
    id: 'what-can-you-do',
    title: 'What can you help with?',
    description: 'See the kinds of questions and tasks this assistant can handle.',
    prompt: 'What can you help me with?',
  },
  {
    id: 'how-rag-works',
    title: 'How do you use my files?',
    description: 'Understand how retrieval-augmented generation works here.',
    prompt: 'How do you use the files I upload to answer questions?',
  },
];

const FlowerLogo = () => {
  return (
    <Box sx={{ width: 48, height: 48, mb: 3 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px', width: '100%', height: '100%' }}>
        {Array.from({ length: 9 }).map((_, i) => (
          <Box
            key={i}
            sx={{
              bgcolor: i === 4 ? 'transparent' : '#000',
              borderRadius: '50%',
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

const WelcomeSection = ({ onPromptSelect }) => {
  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        pb: '60px',
      }}
    >
      <FlowerLogo />

      <Typography
        component="h1"
        sx={{
          fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.5rem' },
          fontWeight: 800,
          color: '#09090b',
          mb: '12px',
          textAlign: 'center',
        }}
      >
        How can we{' '}
        <Box component="span" sx={{ color: 'custom.accentGreenStrong' }}>
          assist
        </Box>{' '}
        you today?
      </Typography>

      <Typography
        sx={{
          color: 'custom.heroSubtitle',
          textAlign: 'center',
          maxWidth: 540,
          fontSize: '0.95rem',
          fontWeight: 500,
          lineHeight: 1.6,
          mb: '48px',
          px: 2,
        }}
      >
        I'm your RAG-powered assistant. Ask me about myself, or upload documents and ask
        questions grounded in your own files.
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
          gap: '15px',
          width: '100%',
          maxWidth: 900,
          px: { xs: 2, md: 0 },
        }}
      >
        {cards.map((card) => (
          <Box
            key={card.id}
            onClick={() => onPromptSelect(card.prompt)}
            sx={{
              bgcolor: 'rgba(255, 255, 255, 0.7)',
              backdropFilter: 'blur(10px)',
              border: '1px solid #22c55e',
              borderRadius: '10px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: 114,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              '&:hover': {
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
                borderColor: '#3b82f6',
                transform: 'translateY(-2px)',
              },
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: 'custom.cardTitle', lineHeight: 1.2, maxWidth: '80%' }}>
                {card.title}
              </Typography>
              <Box
                sx={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '50%',
                  width: 28,
                  height: 28,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#64748b',
                  bgcolor: '#fff',
                  flexShrink: 0,
                }}
              >
                <ArrowOutwardIcon sx={{ fontSize: 16 }} />
              </Box>
            </Box>
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 500, color: 'custom.cardDesc', lineHeight: 1.3 }}>
              {card.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default WelcomeSection;