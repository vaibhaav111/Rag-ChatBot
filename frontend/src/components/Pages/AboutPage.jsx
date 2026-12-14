import { Box, Typography } from '@mui/material';

const AboutCard = ({ title, children }) => {
  return (
    <Box
      sx={{
        bgcolor: 'rgba(255,255,255,0.6)',
        backdropFilter: 'blur(4px)',
        borderRadius: '10px',
        padding: '20px 24px',
        border: '1px solid',
        borderColor: 'custom.cardBorder',
        mt: '12px',
        width: '100%',
      }}
    >
      <Typography sx={{ fontSize: '1.1rem', fontWeight: 700, color: '#09090b', mb: '8px' }}>
        {title}
      </Typography>
      <Typography sx={{ color: '#334155', fontSize: '0.95rem', fontWeight: 500, lineHeight: 1.7 }}>
        {children}
      </Typography>
    </Box>
  );
};

const AboutPage = () => {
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
        About RAG Chatbot
      </Typography>
      <Typography sx={{ color: 'custom.heroSubtitle', mb: '4px', fontSize: '0.95rem', fontWeight: 500 }}>
        Learn how the retrieval-augmented generation system works.
      </Typography>

      <AboutCard title="What is RAG?">
        RAG (Retrieval-Augmented Generation) is an AI framework that combines information
        retrieval with generative language models. This chatbot uses RAG to answer your
        queries based on the documents you upload. Instead of relying solely on pre-trained
        knowledge, it retrieves relevant chunks from your files (PDFs, DOCX, TXT) and
        generates responses grounded in that specific content.
      </AboutCard>

      <AboutCard title="How it works">
        <Box component="span" sx={{ display: 'block' }}>
          <strong>1. Upload</strong> – Add your documents (PDF, DOCX, TXT) using the upload
          page.
        </Box>
        <Box component="span" sx={{ display: 'block' }}>
          <strong>2. Index</strong> – The system processes and indexes the text for fast
          retrieval.
        </Box>
        <Box component="span" sx={{ display: 'block' }}>
          <strong>3. Ask</strong> – Type a question in the chat. The assistant retrieves
          relevant passages from your files.
        </Box>
        <Box component="span" sx={{ display: 'block' }}>
          <strong>4. Generate</strong> – A response is generated using both the retrieved
          context and the AI model's knowledge.
        </Box>
      </AboutCard>

      <AboutCard title="Privacy & Security">
        Your documents are sent securely to the backend for indexing and retrieval only —
        they are used solely to answer your questions and are not shared with third parties.
      </AboutCard>
    </Box>
  );
};

export default AboutPage;
