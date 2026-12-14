// // import { useState, useEffect } from 'react';
// // import {
// //   Box,
// //   Grid,
// //   Paper,
// //   Typography,
// //   Button,
// //   Checkbox,
// //   FormControlLabel,
// //   Link,
// //   IconButton,
// //   Stack,
// // } from '@mui/material';
// // import { createTheme, ThemeProvider } from '@mui/material/styles';
// // import SearchIcon from '@mui/icons-material/Search';
// // import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
// // import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

// // // ---- Theme ------------------------------------------------------------
// // const theme = createTheme({
// //   palette: {
// //     background: { default: '#d3d7dc', paper: '#f5f6f8' },
// //     primary: { main: '#0c0d0e' },
// //     secondary: { main: '#ccff00' },
// //     text: { primary: '#0c0d0e', secondary: '#6c727f' },
// //   },
// //   typography: {
// //     fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
// //   },
// // });

// // const RADIUS_OUTER =1.75; // 20px card radius
// // const RADIUS_SM = '6px'; // small element radius

// // // ---- Nav-driven left column content -------------------------------------
// // // Clicking a nav link swaps the subtitle/title/blurb on the left.
// // const navContent = {
// //   home: {
// //     subtitle: 'RAG CHATBOT PLATFORM',
// //     title: 'ASK YOUR DOCUMENTS ANYTHING, GET ANSWERS INSTANTLY.',
// //     blurb:
// //       "RAGCHATBOT retrieves the right passages from your documents and lets an LLM answer using them — so responses stay grounded in your own data.",
// //     linkLabel: 'Create account',
// //   },
// //   getstarted: {
// //     subtitle: 'GET STARTED',
// //     title: 'UPLOAD DOCS, CONNECT, AND START CHATTING IN MINUTES.',
// //     blurb:
// //       '1. Sign in below. 2. Upload PDFs, docs, or text files. 3. Ask questions in plain English — RAGCHATBOT retrieves relevant context and answers from it.',
// //     linkLabel: 'Read the setup guide',
// //   },
// //   about: {
// //     subtitle: 'ABOUT',
// //     title: 'AN AI CHATBOT DEVELOPED BY VAIBHAV.',
// //     blurb:
// //       'Built end-to-end by Vaibhav, an AI/ML engineer, using LangChain, FastAPI, Pinecone, and Groq — part of a hands-on GenAI portfolio.',
// //     linkLabel: 'View developer profile',
// //   },
// //   forum: {
// //     subtitle: 'COMMUNITY',
// //     title: 'SHARE FEEDBACK AND IDEAS WITH OTHER USERS.',
// //     blurb:
// //       'Have a question about how RAGCHATBOT works, or a feature you want to see? The forum is the place to discuss it.',
// //     linkLabel: 'Visit the forum',
// //   },
// // };

// // // ---- Dynamic info: RAG chatbot facts (right-side rotating banner) -------
// // const slides = [
// //   {
// //     title: 'RAG CHATBOT',
// //     tagline: 'Retrieval-augmented, production-grade',
// //     heroImg:
// //       'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
// //     previewImg:
// //       'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80',
// //     info: 'Built with LangChain + FastAPI, using Pinecone for vector search and OpenAI embeddings paired with Groq (llama-3.3-70b-versatile) for fast chat responses.',
// //   },
// //   {
// //     title: 'Different FILE TYPES',
// //     tagline: 'Flexible document ingestion',
// //     heroImg:
// //       'https://images.unsplash.com/photo-1568952433726-3896e3881c65?auto=format&fit=crop&w=1200&q=80',
// //     previewImg:
// //       'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80',
// //     info: 'A registry-pattern loader supports 35 file types, with a concurrent bulk-upload endpoint (asyncio.gather + semaphore cap) for fast multi-file ingestion.',
// //   },
// //   {
// //     title: 'CLEAN ARCHITECTURE',
// //     tagline: 'Production-ready backend structure',
// //     heroImg:
// //       'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
// //     previewImg:
// //       'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=600&q=80',
// //     info: 'Flat, industry-standard 9-file layout — main, config, models, loader, splitter, retriever, chain, evaluator, vectorstore — separating HTTP routes from business logic.',
// //   },
// //   {
// //     title: 'HYBRID LLM STACK',
// //     tagline: 'OpenAI embeddings + Groq inference',
// //     heroImg:
// //       'https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&w=1200&q=80',
// //     previewImg:
// //       'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=600&q=80',
// //     info: 'OpenAI handles embeddings while Groq powers chat completions — a deliberate choice since Groq has no embeddings endpoint of its own.',
// //   },
// //   // {
// //   //   title: 'BUILT BY VAIBHAV',
// //   //   tagline: 'AI/ML Engineer · Bengaluru',
// //   //   heroImg:
// //   //     'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80',
// //   //   previewImg:
// //   //     'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
// //   //   info: 'Designed and developed by Vaibhav as part of a GenAI portfolio, aimed at showcasing production-level RAG systems for AI engineering roles.',
// //   // },
// // ];

// // const Login = ({ onLogin }) => {
// //   const [name, setName] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [remember, setRemember] = useState(true);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState('');
// //   const [loggedInUser, setLoggedInUser] = useState(null);

// //   const [navKey, setNavKey] = useState('home');
// //   const [index, setIndex] = useState(0);
// //   const [fade, setFade] = useState(true);

// //   const content = navContent[navKey];
// //   const slide = slides[index];

// //   useEffect(() => {
// //     const t = setInterval(() => goTo((index + 1) % slides.length), 5000);
// //     return () => clearInterval(t);
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [index]);

// //   const goTo = (next) => {
// //     setFade(false);
// //     setTimeout(() => {
// //       setIndex(next);
// //       setFade(true);
// //     }, 200);
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError('');

// //     if (!name || !password) {
// //       setError('Name and password are required.');
// //       return;
// //     }

// //     setLoading(true);
// //     try {
// //       if (name.trim().toLowerCase() !== 'admin') {
// //         throw new Error('Invalid name. Only "admin" is allowed.');
// //       }

// //       setLoggedInUser({ name });
// //       onLogin && onLogin({ name });
// //     } catch (err) {
// //       setError(err?.message || 'Login failed.');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <ThemeProvider theme={theme}>
// //       <Box
// //         sx={{
// //           width: '100vw',
// //           height: '100vh',
// //           minHeight: '100vh',
// //           bgcolor: 'background.default',
// //           display: 'flex',
// //           justifyContent: 'center',
// //           alignItems: 'center',
// //           p: { xs: 1.5, sm: '1.2vw' },
// //           overflow: 'auto',
// //         }}
// //       >
// //         <Paper
// //           elevation={0}
// //           sx={{
// //             bgcolor: 'background.paper',
// //             width: '100%',
// //             height: { xs: 'auto', md: '100%' },
// //             minHeight: { xs: '100vh', md: 'auto' },
// //             borderRadius: RADIUS_OUTER,
// //             p: { xs: '20px', sm: '24px 36px' },
// //             display: 'flex',
// //             flexDirection: 'column',
// //             boxShadow: '0 30px 60px rgba(0, 0, 0, 0.12)',
// //           }}
// //         >
// //           {/* ---------------- Navbar ---------------- */}
// //           <Box
// //             component="header"
// //             sx={{
// //               display: 'flex',
// //               alignItems: 'center',
// //               justifyContent: 'space-between',
// //               height: 52,
// //               mb: 2.5,
// //               flexWrap: 'wrap',
// //               rowGap: 1.5,
// //             }}
// //           >
// //             <Typography fontWeight={800} fontSize={18} letterSpacing="1.5px">
// //               RAGCHATBOT
// //             </Typography>

// //             <Stack
// //               component="nav"
// //               direction="row"
// //               spacing={3.5}
// //               sx={{ display: { xs: 'none', lg: 'flex' } }}
// //             >
// //               {[
// //                 { key: 'home', label: 'Home' },
// //                 { key: 'getstarted', label: 'Get started' },
// //                 { key: 'about', label: 'About' },
// //                 { key: 'forum', label: 'Forum' },
// //               ].map((item) => (
// //                 <Link
// //                   key={item.key}
// //                   component="button"
// //                   onClick={() => setNavKey(item.key)}
// //                   underline="none"
// //                   sx={{
// //                     fontSize: 13,
// //                     fontWeight: 600,
// //                     color: navKey === item.key ? 'text.primary' : 'text.secondary',
// //                     transition: 'color 0.2s ease',
// //                     '&:hover': { color: 'text.primary' },
// //                   }}
// //                 >
// //                   {item.label}
// //                 </Link>
// //               ))}
// //             </Stack>

// //             <Box
// //               sx={{
// //                 display: { xs: 'none', sm: 'flex' },
// //                 alignItems: 'center',
// //                 bgcolor: '#eaecef',
// //                 borderRadius: '30px',
// //                 px: '18px',
// //                 py: '10px',
// //                 width: { sm: 220, md: 320 },
// //                 gap: '10px',
// //                 transition: 'background-color 0.2s, box-shadow 0.2s',
// //                 '&:focus-within': {
// //                   bgcolor: '#ffffff',
// //                   boxShadow: '0 0 0 2px rgba(0,0,0,0.08)',
// //                 },
// //               }}
// //             >
// //               <SearchIcon sx={{ fontSize: 15, color: 'text.secondary' }} />
// //               <Box
// //                 component="input"
// //                 placeholder='Try "How does RAG work?"'
// //                 sx={{
// //                   border: 'none',
// //                   outline: 'none',
// //                   bgcolor: 'transparent',
// //                   fontSize: 13,
// //                   fontWeight: 500,
// //                   width: '100%',
// //                   fontFamily: 'inherit',
// //                   color: 'text.primary',
// //                   '&::placeholder': { color: '#9ea4b0' },
// //                 }}
// //               />
// //             </Box>

// //             <Button
// //               disableElevation
// //               sx={{
// //                 bgcolor: 'secondary.main',
// //                 color: 'text.primary',
// //                 px: '28px',
// //                 py: '10px',
// //                 borderRadius: '30px',
// //                 fontWeight: 700,
// //                 fontSize: 13,
// //                 textTransform: 'none',
// //                 '&:hover': { bgcolor: '#b8e600', transform: 'translateY(-1px)' },
// //               }}
// //             >
// //               Login
// //             </Button>
// //           </Box>

// //           {/* ---------------- Main grid ---------------- */}
// //           <Grid container spacing={4} sx={{ flex: 1, minHeight: 0 }}>
// //             {/* ---------------- Left column ---------------- */}
// //             <Grid item xs={12} md={5.7}>
// //               <Stack justifyContent="space-between" sx={{ height: '100%', py: '12px 0 4px 0' }} spacing={4}>
// //                 <Box>
// //                   <Typography fontSize={11} fontWeight={800} letterSpacing="2px" color="text.secondary" mb={2.5}>
// //                     {content.subtitle}
// //                   </Typography>

// //                   <Typography
// //                     component="h1"
// //                     sx={{
// //                       fontFamily: "'Nunito', 'Plus Jakarta Sans', sans-serif",
// //                       fontWeight: 900,
// //                       lineHeight: 1.12,
// //                       color: 'text.primary',
// //                       letterSpacing: '-1.2px',
// //                       textTransform: 'uppercase',
// //                       fontSize: { xs: 28, sm: 34, md: 'clamp(32px, 3.2vw, 48px)' },
// //                       transition: 'opacity 0.2s ease',
// //                     }}
// //                   >
// //                     {content.title}
// //                   </Typography>

// //                   <Typography fontSize={13} color="text.secondary" fontWeight={500} mt={2} sx={{ maxWidth: 460, lineHeight: 1.6 }}>
// //                     {content.blurb}
// //                   </Typography>

// //                   <Box sx={{ mt: 4.5 }}>
// //                     <Typography fontSize={12} color="text.secondary" fontWeight={500} mb={0.75}>
// //                       Don't have an account?
// //                     </Typography>
// //                     <Link
// //                       component="button"
// //                       underline="always"
// //                       color="text.primary"
// //                       fontWeight={700}
// //                       fontSize={13}
// //                       sx={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
// //                     >
// //                       {content.linkLabel} &rarr;
// //                     </Link>
// //                   </Box>
// //                 </Box>

// //                 {/* Banner card */}
// //                 <Box
// //                   sx={{
// //                     position: 'relative',
// //                     borderRadius: RADIUS_OUTER,
// //                     overflow: 'hidden',
// //                     height: 180,
// //                     width: '100%',
// //                     boxShadow: '0 12px 30px rgba(0,0,0,0.08)',
// //                   }}
// //                 >
// //                   <Box
// //                     component="img"
// //                     src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80"
// //                     alt="RAGCHATBOT workspace"
// //                     sx={{
// //                       width: '100%',
// //                       height: '100%',
// //                       objectFit: 'cover',
// //                       filter: 'grayscale(100%) brightness(0.65)',
// //                     }}
// //                   />
// //                   <Box
// //                     sx={{
// //                       position: 'absolute',
// //                       inset: 0,
// //                       p: { xs: '18px 20px', sm: '24px 28px' },
// //                       display: 'grid',
// //                       gridTemplateColumns: { xs: '1fr', sm: '130px 1fr' },
// //                       alignItems: 'center',
// //                       background: 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 100%)',
// //                       color: '#ffffff',
// //                     }}
// //                   >
// //                     <Typography fontSize={14} fontWeight={700}>
// //                       About us
// //                     </Typography>
// //                     <Typography fontSize={11.5} lineHeight={1.5} color="#d4d4d8">
// //                       RAGCHATBOT is an AI chatbot developed by Vaibhav — a retrieval-augmented assistant
// //                       that answers questions grounded in your own documents.
// //                     </Typography>
// //                   </Box>
// //                 </Box>
// //               </Stack>
// //             </Grid>

// //             {/* ---------------- Right hero column ---------------- */}
// //             <Grid item xs={12} md={6.3}>
// //               <Box
// //                 sx={{
// //                   position: 'relative',
// //                   borderRadius: RADIUS_OUTER,
// //                   overflow: 'hidden',
// //                   height: { xs: 480, sm: 560, md: '100%' },
// //                   minHeight: { xs: 480, md: 500 },
// //                   bgcolor: '#000',
// //                   boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
// //                 }}
// //               >
// //                 <Box
// //                   component="img"
// //                   src={slide.heroImg}
// //                   alt={slide.title}
// //                   sx={{
// //                     width: '100%',
// //                     height: '100%',
// //                     objectFit: 'cover',
// //                     filter: 'grayscale(100%) brightness(0.7)',
// //                     opacity: fade ? 1 : 0,
// //                     transition: 'opacity 0.4s ease-in-out',
// //                   }}
// //                 />

// //                 <Box
// //                   sx={{
// //                     position: 'absolute',
// //                     top: 28,
// //                     left: '50%',
// //                     transform: 'translateX(-50%)',
// //                     textAlign: 'center',
// //                     color: '#ffffff',
// //                     pointerEvents: 'none',
// //                     width: '100%',
// //                     px: 2,
// //                   }}
// //                 >
// //                   <Typography fontSize={12} letterSpacing="2.5px" fontWeight={800} sx={{ textTransform: 'uppercase' }}>
// //                     {slide.title}
// //                   </Typography>
// //                   <Typography fontSize={10} color="#a1a1aa" fontWeight={500} mt="2px">
// //                     {slide.tagline}
// //                   </Typography>
// //                 </Box>

// //                 {/* Glassmorphic login form */}
// //                 <Box
// //                   sx={{
// //                     position: 'absolute',
// //                     top: '48%',
// //                     left: '50%',
// //                     transform: 'translate(-50%, -50%)',
// //                     width: '90%',
// //                     maxWidth: 500,
// //                     bgcolor: 'rgba(255, 255, 255, 0.92)',
// //                     backdropFilter: 'blur(16px)',
// //                     WebkitBackdropFilter: 'blur(16px)',
// //                     border: '1px solid rgba(255, 255, 255, 0.6)',
// //                     borderRadius: RADIUS_OUTER,
// //                     p: '24px',
// //                     boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
// //                   }}
// //                 >
// //                   <Typography fontSize={14} fontWeight={700} textAlign="center" mb={2.5}>
// //                     Login to your account
// //                   </Typography>

// //                   {loggedInUser && (
// //                     <Typography fontSize={12} fontWeight={700} textAlign="center" color="success.main" mb={1.5}>
// //                       Welcome, {loggedInUser.name}!
// //                     </Typography>
// //                   )}

// //                   <Box component="form" onSubmit={handleSubmit} noValidate>
// //                     <Box sx={{ mb: '14px' }}>
// //                       <Typography
// //                         component="label"
// //                         htmlFor="name"
// //                         sx={{ display: 'block', fontSize: 15, color: 'text.secondary', mb: '4px', fontWeight: 600 }}
// //                       >
// //                         Name
// //                       </Typography>
// //                       <Box
// //                         component="input"
// //                         id="name"
// //                         type="text"
// //                         value={name}
// //                         onChange={(e) => setName(e.target.value)}
// //                         placeholder="Enter your name"
// //                         sx={{
// //                           width: '100%',
// //                           border: 'none',
// //                           borderBottom: '1.5px solid #e2e4e9',
// //                           py: '6px',
// //                           fontSize: 15,
// //                           fontWeight: 600,
// //                           color: 'text.primary',
// //                           bgcolor: 'transparent',
// //                           outline: 'none',
// //                           fontFamily: 'inherit',
// //                           transition: 'border-color 0.2s',
// //                           '&:focus': { borderBottomColor: '#0c0d0e' },
// //                         }}
// //                       />
// //                     </Box>

// //                     <Box sx={{ mb: '14px' }}>
// //                       <Typography
// //                         component="label"
// //                         htmlFor="password"
// //                         sx={{ display: 'block', fontSize: 15, color: 'text.secondary', mb: '4px', fontWeight: 600 }}
// //                       >
// //                         Password
// //                       </Typography>
// //                       <Box
// //                         component="input"
// //                         id="password"
// //                         type="password"
// //                         value={password}
// //                         onChange={(e) => setPassword(e.target.value)}
// //                         placeholder="Enter your password"
// //                         sx={{
// //                           width: '100%',
// //                           border: 'none',
// //                           borderBottom: '1.5px solid #e2e4e9',
// //                           py: '6px',
// //                           fontSize: 15,
// //                           fontWeight: 600,
// //                           color: 'black',
// //                           bgcolor: 'transparent',
// //                           outline: 'none',
// //                           fontFamily: 'inherit',
// //                           transition: 'border-color 0.2s',
// //                           '&:focus': { borderBottomColor: '#0c0d0e' },
// //                         }}
// //                       />
// //                     </Box>

// //                     <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ my: '16px' }}>
// //                       <Typography color="text.primary" fontSize={12} sx={{ userSelect: 'all' }}>
// //                        Name: admin
// //                       </Typography>
// //                       <Typography color="text.primary" fontSize={12} sx={{ userSelect: 'all' }}>
// //                        Password: VWInlmeJMgzxiloa6RnHBpwVOoKMaPIz
// //                       </Typography>
// //                     </Stack>

// //                     {error && (
// //                       <Typography color="error" fontSize={11} mb={1}>
// //                         {error}
// //                       </Typography>
// //                     )}

// //                     <Button
// //                       type="submit"
// //                       fullWidth
// //                       disabled={loading}
// //                       disableElevation
// //                       sx={{
// //                         bgcolor: 'text.primary',
// //                         color: '#ffffff',
// //                         py: '12px',
// //                         borderRadius:1.50,
// //                         fontWeight: 700,
// //                         fontSize: 12,
// //                         textTransform: 'none',
// //                         mb: '14px',
// //                         '&:hover': { bgcolor: '#22252a' },
// //                         '&:active': { transform: 'scale(0.98)' },
// //                       }}
// //                     >
// //                       {loading ? 'Logging in…' : 'Login'}
// //                     </Button>
// //                   </Box>

// //                   <Box sx={{ height: 62, borderRadius: RADIUS_SM, overflow: 'hidden' }}>
// //                     <Box
// //                       component="img"
// //                       src={slide.previewImg}
// //                       alt="Preview"
// //                       sx={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)' }}
// //                     />
// //                   </Box>
// //                 </Box>

// //                 {/* Slider controls */}
// //                 <Box
// //                   sx={{
// //                     position: 'absolute',
// //                     bottom: { xs: 14, md: 24 },
// //                     left: { xs: 18, md: 28 },
// //                     right: { xs: 18, md: 28 },
// //                     color: '#ffffff',
// //                   }}
// //                 >
// //                   <Typography
// //                     fontSize={11}
// //                     color="#d4d4d8"
// //                     fontWeight={500}
// //                     sx={{
// //                       mb: 1,
// //                       display: '-webkit-box',
// //                       WebkitLineClamp: 2,
// //                       WebkitBoxOrient: 'vertical',
// //                       overflow: 'hidden',
// //                     }}
// //                   >
// //                     {slide.info}
// //                   </Typography>
// //                   <Stack direction="row" justifyContent="space-between" alignItems="center">
// //                     <Typography fontSize={12} fontWeight={700}>
// //                       {String(index + 1).padStart(2, '0')}/{String(slides.length).padStart(2, '0')}
// //                     </Typography>
// //                     <Stack direction="row" spacing="8px">
// //                       <IconButton
// //                         onClick={() => goTo((index - 1 + slides.length) % slides.length)}
// //                         sx={{
// //                           width: 32,
// //                           height: 32,
// //                           borderRadius: RADIUS_SM,
// //                           bgcolor: 'rgba(0, 0, 0, 0.4)',
// //                           backdropFilter: 'blur(8px)',
// //                           border: '1px solid rgba(255, 255, 255, 0.2)',
// //                           color: '#ffffff',
// //                           '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.8)', borderColor: 'rgba(255, 255, 255, 0.4)' },
// //                         }}
// //                       >
// //                         <ArrowBackIosNewIcon sx={{ fontSize: 12 }} />
// //                       </IconButton>
// //                       <IconButton
// //                         onClick={() => goTo((index + 1) % slides.length)}
// //                         sx={{
// //                           width: 32,
// //                           height: 32,
// //                           borderRadius: RADIUS_SM,
// //                           bgcolor: 'rgba(0, 0, 0, 0.4)',
// //                           backdropFilter: 'blur(8px)',
// //                           border: '1px solid rgba(255, 255, 255, 0.2)',
// //                           color: '#ffffff',
// //                           '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.8)', borderColor: 'rgba(255, 255, 255, 0.4)' },
// //                         }}
// //                       >
// //                         <ArrowForwardIosIcon sx={{ fontSize: 12 }} />
// //                       </IconButton>
// //                     </Stack>
// //                   </Stack>
// //                 </Box>
// //               </Box>
// //             </Grid>
// //           </Grid>
// //         </Paper>
// //       </Box>
// //     </ThemeProvider>
// //   );
// // };

// // export default Login;


// import { useState, useEffect } from 'react';
// import {
//   Box,
//   Grid,
//   Paper,
//   Typography,
//   Button,
//   Link,
//   IconButton,
//   Stack,
// } from '@mui/material';
// import { createTheme, ThemeProvider } from '@mui/material/styles';
// import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
// import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

// // ---- Theme ------------------------------------------------------------
// const theme = createTheme({
//   palette: {
//     background: { default: '#d3d7dc', paper: '#f5f6f8' },
//     primary: { main: '#0c0d0e' },
//     secondary: { main: '#ccff00' },
//     text: { primary: '#0c0d0e', secondary: '#6c727f' },
//   },
//   typography: {
//     fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
//   },
// });

// const RADIUS_OUTER = 1.75;
// const RADIUS_SM = '6px';

// // ---- Nav-driven left column content -------------------------------------
// const navContent = {
//   home: {
//     subtitle: 'RAG CHATBOT PLATFORM',
//     title: 'ASK YOUR DOCUMENTS ANYTHING, GET ANSWERS INSTANTLY.',
//     blurb:
//       "RAGCHATBOT retrieves the right passages from your documents and lets an LLM answer using them — so responses stay grounded in your own data.",
//     linkLabel: 'Create account',
//   },
//   getstarted: {
//     subtitle: 'GET STARTED',
//     title: 'UPLOAD DOCS, CONNECT, AND START CHATTING IN MINUTES.',
//     blurb:
//       '1. Sign in below. 2. Upload PDFs, docs, or text files. 3. Ask questions in plain English — RAGCHATBOT retrieves relevant context and answers from it.',
//     linkLabel: 'Read the setup guide',
//   },
//   about: {
//     subtitle: 'ABOUT',
//     title: 'AN AI CHATBOT DEVELOPED BY VAIBHAV.',
//     blurb:
//       'Built end-to-end by Vaibhav, an AI/ML engineer, using LangChain, FastAPI, Pinecone, and Groq — part of a hands-on GenAI portfolio.',
//     linkLabel: 'View developer profile',
//   },
//   forum: {
//     subtitle: 'COMMUNITY',
//     title: 'SHARE FEEDBACK AND IDEAS WITH OTHER USERS.',
//     blurb:
//       'Have a question about how RAGCHATBOT works, or a feature you want to see? The forum is the place to discuss it.',
//     linkLabel: 'Visit the forum',
//   },
// };

// // ---- Dynamic info: RAG chatbot facts (right-side rotating banner) -------
// const slides = [
//   {
//     title: 'RAG CHATBOT',
//     tagline: 'Retrieval-augmented, production-grade',
//     heroImg:
//       'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
//     previewImg:
//       'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80',
//     info: 'Built with LangChain + FastAPI, using Pinecone for vector search and OpenAI embeddings paired with Groq (llama-3.3-70b-versatile) for fast chat responses.',
//   },
//   {
//     title: 'Different FILE TYPES',
//     tagline: 'Flexible document ingestion',
//     heroImg:
//       'https://images.unsplash.com/photo-1568952433726-3896e3881c65?auto=format&fit=crop&w=1200&q=80',
//     previewImg:
//       'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80',
//     info: 'A registry-pattern loader supports 35 file types, with a concurrent bulk-upload endpoint (asyncio.gather + semaphore cap) for fast multi-file ingestion.',
//   },
//   {
//     title: 'CLEAN ARCHITECTURE',
//     tagline: 'Production-ready backend structure',
//     heroImg:
//       'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
//     previewImg:
//       'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=600&q=80',
//     info: 'Flat, industry-standard 9-file layout — main, config, models, loader, splitter, retriever, chain, evaluator, vectorstore — separating HTTP routes from business logic.',
//   },
//   {
//     title: 'HYBRID LLM STACK',
//     tagline: 'OpenAI embeddings + Groq inference',
//     heroImg:
//       'https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&w=1200&q=80',
//     previewImg:
//       'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=600&q=80',
//     info: 'OpenAI handles embeddings while Groq powers chat completions — a deliberate choice since Groq has no embeddings endpoint of its own.',
//   },
// ];

// const Login = ({ onLogin }) => {
//   const [name, setName] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [loggedInUser, setLoggedInUser] = useState(null);

//   const [navKey, setNavKey] = useState('home');
//   const [index, setIndex] = useState(0);
//   const [fade, setFade] = useState(true);

//   const content = navContent[navKey];
//   const slide = slides[index];

//   useEffect(() => {
//     const t = setInterval(() => goTo((index + 1) % slides.length), 5000);
//     return () => clearInterval(t);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [index]);

//   const goTo = (next) => {
//     setFade(false);
//     setTimeout(() => {
//       setIndex(next);
//       setFade(true);
//     }, 200);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');

//     if (!name || !password) {
//       setError('Name and password are required.');
//       return;
//     }

//     setLoading(true);
//     try {
//       if (name.trim().toLowerCase() !== 'admin') {
//         throw new Error('Invalid name. Only "admin" is allowed.');
//       }

//       setLoggedInUser({ name });
//       onLogin && onLogin({ name });
//     } catch (err) {
//       setError(err?.message || 'Login failed.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <ThemeProvider theme={theme}>
//       <Box
//         sx={{
//           width: '100vw',
//           height: '100vh',
//           bgcolor: 'background.default',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           p: 2,
//           overflow: 'hidden',
//         }}
//       >
//         <Paper
//           elevation={0}
//           sx={{
//             bgcolor: 'background.paper',
//             width: '100%',
//             maxWidth: '1400px',
//             height: '95vh',
//             maxHeight: '900px',
//             borderRadius: RADIUS_OUTER,
//             p: { xs: '20px', sm: '28px 36px' },
//             display: 'flex',
//             flexDirection: 'column',
//             boxShadow: '0 30px 60px rgba(0, 0, 0, 0.12)',
//             overflow: 'hidden',
//           }}
//         >
//           {/* ---------------- Navbar ---------------- */}
//           <Box
//             component="header"
//             sx={{
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'space-between',
//               height: 52,
//               mb: 2,
//               flexShrink: 0,
//             }}
//           >
//             <Typography fontWeight={800} fontSize={18} letterSpacing="1.5px">
//               RAGCHATBOT
//             </Typography>

//             <Stack
//               component="nav"
//               direction="row"
//               spacing={3.5}
//               sx={{ display: { xs: 'none', lg: 'flex' } }}
//             >
//               {[
//                 { key: 'home', label: 'Home' },
//                 { key: 'getstarted', label: 'Get started' },
//                 { key: 'about', label: 'About' },
//                 { key: 'forum', label: 'Forum' },
//               ].map((item) => (
//                 <Link
//                   key={item.key}
//                   component="button"
//                   onClick={() => setNavKey(item.key)}
//                   underline="none"
//                   sx={{
//                     fontSize: 13,
//                     fontWeight: 600,
//                     color: navKey === item.key ? 'text.primary' : 'text.secondary',
//                     transition: 'color 0.2s ease',
//                     '&:hover': { color: 'text.primary' },
//                   }}
//                 >
//                   {item.label}
//                 </Link>
//               ))}
//             </Stack>

//             <Box sx={{ width: { sm: 220, md: 320 } }} />
//           </Box>

//           {/* ---------------- Main grid ---------------- */}
//           <Grid container spacing={3} sx={{ flex: 1, minHeight: 0, height: 'calc(100% - 60px)' }}>
//             {/* ---------------- Left column ---------------- */}
//             <Grid item xs={12} md={5.7} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
//               <Stack justifyContent="space-between" sx={{ height: '100%' }} spacing={2}>
//                 <Box sx={{ flex: 1, overflow: 'auto' }}>
//                   <Typography fontSize={11} fontWeight={800} letterSpacing="2px" color="text.secondary" mb={2}>
//                     {content.subtitle}
//                   </Typography>

//                   <Typography
//                     component="h1"
//                     sx={{
//                       fontFamily: "'Nunito', 'Plus Jakarta Sans', sans-serif",
//                       fontWeight: 900,
//                       lineHeight: 1.12,
//                       color: 'text.primary',
//                       letterSpacing: '-1.2px',
//                       textTransform: 'uppercase',
//                       fontSize: { xs: 24, sm: 28, md: 'clamp(28px, 2.8vw, 40px)' },
//                       transition: 'opacity 0.2s ease',
//                     }}
//                   >
//                     {content.title}
//                   </Typography>

//                   <Typography fontSize={13} color="text.secondary" fontWeight={500} mt={1.5} sx={{ maxWidth: 460, lineHeight: 1.6 }}>
//                     {content.blurb}
//                   </Typography>

//                   <Box sx={{ mt: 3 }}>
//                     <Typography fontSize={12} color="text.secondary" fontWeight={500} mb={0.75}>
//                       Don't have an account?
//                     </Typography>
//                     <Link
//                       component="button"
//                       underline="always"
//                       color="text.primary"
//                       fontWeight={700}
//                       fontSize={13}
//                       sx={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
//                     >
//                       {content.linkLabel} &rarr;
//                     </Link>
//                   </Box>
//                 </Box>

//                 {/* Banner card */}
//                 <Box
//                   sx={{
//                     position: 'relative',
//                     borderRadius: RADIUS_OUTER,
//                     overflow: 'hidden',
//                     height: 140,
//                     width: '100%',
//                     flexShrink: 0,
//                     boxShadow: '0 12px 30px rgba(0,0,0,0.08)',
//                   }}
//                 >
//                   <Box
//                     component="img"
//                     src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80"
//                     alt="RAGCHATBOT workspace"
//                     sx={{
//                       width: '100%',
//                       height: '100%',
//                       objectFit: 'cover',
//                       filter: 'grayscale(100%) brightness(0.65)',
//                     }}
//                   />
//                   <Box
//                     sx={{
//                       position: 'absolute',
//                       inset: 0,
//                       p: { xs: '14px 18px', sm: '18px 24px' },
//                       display: 'grid',
//                       gridTemplateColumns: { xs: '1fr', sm: '100px 1fr' },
//                       alignItems: 'center',
//                       background: 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 100%)',
//                       color: '#ffffff',
//                     }}
//                   >
//                     <Typography fontSize={13} fontWeight={700}>
//                       About us
//                     </Typography>
//                     <Typography fontSize={11} lineHeight={1.4} color="#d4d4d8">
//                       RAGCHATBOT is an AI chatbot developed by Vaibhav — a retrieval-augmented assistant
//                       that answers questions grounded in your own documents.
//                     </Typography>
//                   </Box>
//                 </Box>
//               </Stack>
//             </Grid>

//             {/* ---------------- Right hero column ---------------- */}
//             <Grid item xs={12} md={6.3} sx={{ height: '100%' }}>
//               <Box
//                 sx={{
//                   position: 'relative',
//                   borderRadius: RADIUS_OUTER,
//                   overflow: 'hidden',
//                   height: '100%',
//                   minHeight: 400,
//                   bgcolor: '#000',
//                   boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
//                 }}
//               >
//                 <Box
//                   component="img"
//                   src={slide.heroImg}
//                   alt={slide.title}
//                   sx={{
//                     width: '100%',
//                     height: '100%',
//                     objectFit: 'cover',
//                     filter: 'grayscale(100%) brightness(0.7)',
//                     opacity: fade ? 1 : 0,
//                     transition: 'opacity 0.4s ease-in-out',
//                   }}
//                 />

//                 <Box
//                   sx={{
//                     position: 'absolute',
//                     top: 20,
//                     left: '50%',
//                     transform: 'translateX(-50%)',
//                     textAlign: 'center',
//                     color: '#ffffff',
//                     pointerEvents: 'none',
//                     width: '100%',
//                     px: 2,
//                   }}
//                 >
//                   <Typography fontSize={11} letterSpacing="2.5px" fontWeight={800} sx={{ textTransform: 'uppercase' }}>
//                     {slide.title}
//                   </Typography>
//                   <Typography fontSize={9} color="#a1a1aa" fontWeight={500} mt="2px">
//                     {slide.tagline}
//                   </Typography>
//                 </Box>

//                 {/* Glassmorphic login form */}
//                 <Box
//                   sx={{
//                     position: 'absolute',
//                     top: '50%',
//                     left: '50%',
//                     transform: 'translate(-50%, -50%)',
//                     width: '88%',
//                     maxWidth: 460,
//                     bgcolor: 'rgba(255, 255, 255, 0.92)',
//                     backdropFilter: 'blur(16px)',
//                     WebkitBackdropFilter: 'blur(16px)',
//                     border: '1px solid rgba(255, 255, 255, 0.6)',
//                     borderRadius: RADIUS_OUTER,
//                     p: '20px 24px',
//                     boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
//                   }}
//                 >
//                   <Typography fontSize={14} fontWeight={700} textAlign="center" mb={2}>
//                     Login to your account
//                   </Typography>

//                   {loggedInUser && (
//                     <Typography fontSize={12} fontWeight={700} textAlign="center" color="success.main" mb={1}>
//                       Welcome, {loggedInUser.name}!
//                     </Typography>
//                   )}

//                   <Box component="form" onSubmit={handleSubmit} noValidate>
//                     <Box sx={{ mb: '12px' }}>
//                       <Typography
//                         component="label"
//                         htmlFor="name"
//                         sx={{ display: 'block', fontSize: 14, color: 'text.secondary', mb: '4px', fontWeight: 600 }}
//                       >
//                         Name
//                       </Typography>
//                       <Box
//                         component="input"
//                         id="name"
//                         type="text"
//                         value={name}
//                         onChange={(e) => setName(e.target.value)}
//                         placeholder="Enter your name"
//                         sx={{
//                           width: '100%',
//                           border: 'none',
//                           borderBottom: '1.5px solid #e2e4e9',
//                           py: '5px',
//                           fontSize: 14,
//                           fontWeight: 600,
//                           color: 'text.primary',
//                           bgcolor: 'transparent',
//                           outline: 'none',
//                           fontFamily: 'inherit',
//                           transition: 'border-color 0.2s',
//                           '&:focus': { borderBottomColor: '#0c0d0e' },
//                         }}
//                       />
//                     </Box>

//                     <Box sx={{ mb: '12px' }}>
//                       <Typography
//                         component="label"
//                         htmlFor="password"
//                         sx={{ display: 'block', fontSize: 14, color: 'text.secondary', mb: '4px', fontWeight: 600 }}
//                       >
//                         Password
//                       </Typography>
//                       <Box
//                         component="input"
//                         id="password"
//                         type="password"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                         placeholder="Enter your password"
//                         sx={{
//                           width: '100%',
//                           border: 'none',
//                           borderBottom: '1.5px solid #e2e4e9',
//                           py: '5px',
//                           fontSize: 14,
//                           fontWeight: 600,
//                           color: 'black',
//                           bgcolor: 'transparent',
//                           outline: 'none',
//                           fontFamily: 'inherit',
//                           transition: 'border-color 0.2s',
//                           '&:focus': { borderBottomColor: '#0c0d0e' },
//                         }}
//                       />
//                     </Box>

//                     <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ my: '12px' }}>
//                       <Typography color="text.primary" fontSize={11} sx={{ userSelect: 'all' }}>
//                         Name: admin
//                       </Typography>
//                       <Typography color="text.primary" fontSize={11} sx={{ userSelect: 'all' }}>
//                         Password: VWInlmeJMgzxiloa6RnHBpwVOoKMaPIz
//                       </Typography>
//                     </Stack>

//                     {error && (
//                       <Typography color="error" fontSize={11} mb={1}>
//                         {error}
//                       </Typography>
//                     )}

//                     <Button
//                       type="submit"
//                       fullWidth
//                       disabled={loading}
//                       disableElevation
//                       sx={{
//                         bgcolor: 'text.primary',
//                         color: '#ffffff',
//                         py: '10px',
//                         borderRadius: 1.5,
//                         fontWeight: 700,
//                         fontSize: 12,
//                         textTransform: 'none',
//                         mb: '12px',
//                         '&:hover': { bgcolor: '#22252a' },
//                         '&:active': { transform: 'scale(0.98)' },
//                       }}
//                     >
//                       {loading ? 'Logging in…' : 'Login'}
//                     </Button>
//                   </Box>

//                   <Box sx={{ height: 52, borderRadius: RADIUS_SM, overflow: 'hidden' }}>
//                     <Box
//                       component="img"
//                       src={slide.previewImg}
//                       alt="Preview"
//                       sx={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)' }}
//                     />
//                   </Box>
//                 </Box>

//                 {/* Slider controls */}
//                 <Box
//                   sx={{
//                     position: 'absolute',
//                     bottom: { xs: 12, md: 18 },
//                     left: { xs: 16, md: 22 },
//                     right: { xs: 16, md: 22 },
//                     color: '#ffffff',
//                   }}
//                 >
//                   <Typography
//                     fontSize={10}
//                     color="#d4d4d8"
//                     fontWeight={500}
//                     sx={{
//                       mb: 0.5,
//                       display: '-webkit-box',
//                       WebkitLineClamp: 2,
//                       WebkitBoxOrient: 'vertical',
//                       overflow: 'hidden',
//                     }}
//                   >
//                     {slide.info}
//                   </Typography>
//                   <Stack direction="row" justifyContent="space-between" alignItems="center">
//                     <Typography fontSize={11} fontWeight={700}>
//                       {String(index + 1).padStart(2, '0')}/{String(slides.length).padStart(2, '0')}
//                     </Typography>
//                     <Stack direction="row" spacing="6px">
//                       <IconButton
//                         onClick={() => goTo((index - 1 + slides.length) % slides.length)}
//                         sx={{
//                           width: 28,
//                           height: 28,
//                           borderRadius: RADIUS_SM,
//                           bgcolor: 'rgba(0, 0, 0, 0.4)',
//                           backdropFilter: 'blur(8px)',
//                           border: '1px solid rgba(255, 255, 255, 0.2)',
//                           color: '#ffffff',
//                           '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.8)', borderColor: 'rgba(255, 255, 255, 0.4)' },
//                         }}
//                       >
//                         <ArrowBackIosNewIcon sx={{ fontSize: 11 }} />
//                       </IconButton>
//                       <IconButton
//                         onClick={() => goTo((index + 1) % slides.length)}
//                         sx={{
//                           width: 28,
//                           height: 28,
//                           borderRadius: RADIUS_SM,
//                           bgcolor: 'rgba(0, 0, 0, 0.4)',
//                           backdropFilter: 'blur(8px)',
//                           border: '1px solid rgba(255, 255, 255, 0.2)',
//                           color: '#ffffff',
//                           '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.8)', borderColor: 'rgba(255, 255, 255, 0.4)' },
//                         }}
//                       >
//                         <ArrowForwardIosIcon sx={{ fontSize: 11 }} />
//                       </IconButton>
//                     </Stack>
//                   </Stack>
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         </Paper>
//       </Box>
//     </ThemeProvider>
//   );
// };

// export default Login;



import { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  Link,
  IconButton,
  Stack,
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

// ---- Theme ------------------------------------------------------------
const theme = createTheme({
  palette: {
    background: { default: '#d3d7dc', paper: '#f5f6f8' },
    primary: { main: '#0c0d0e' },
    secondary: { main: '#ccff00' },
    text: { primary: '#0c0d0e', secondary: '#6c727f' },
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
  },
});

const RADIUS_OUTER = 1.75;
const RADIUS_SM = '6px';

// ---- Nav-driven left column content -------------------------------------
const navContent = {
  home: {
    subtitle: 'RAG CHATBOT PLATFORM',
    title: 'ASK YOUR DOCUMENTS ANYTHING, GET ANSWERS INSTANTLY.',
    blurb:
      "RAGCHATBOT retrieves the right passages from your documents and lets an LLM answer using them — so responses stay grounded in your own data.",
    linkLabel: 'Create account',
  },
  getstarted: {
    subtitle: 'GET STARTED',
    title: 'UPLOAD DOCS, CONNECT, AND START CHATTING IN MINUTES.',
    blurb:
      '1. Sign in below. 2. Upload PDFs, docs, or text files. 3. Ask questions in plain English — RAGCHATBOT retrieves relevant context and answers from it.',
    linkLabel: 'Read the setup guide',
  },
  about: {
    subtitle: 'ABOUT',
    title: 'AN AI CHATBOT DEVELOPED BY VAIBHAV.',
    blurb:
      'Built end-to-end by Vaibhav, an AI/ML engineer, using LangChain, FastAPI, Pinecone, and Groq — part of a hands-on GenAI portfolio.',
    linkLabel: 'View developer profile',
  },
  forum: {
    subtitle: 'COMMUNITY',
    title: 'SHARE FEEDBACK AND IDEAS WITH OTHER USERS.',
    blurb:
      'Have a question about how RAGCHATBOT works, or a feature you want to see? The forum is the place to discuss it.',
    linkLabel: 'Visit the forum',
  },
};

// ---- Dynamic info: RAG chatbot facts (right-side rotating banner) -------
const slides = [
  {
    title: 'RAG CHATBOT',
    tagline: 'Retrieval-augmented, production-grade',
    heroImg:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    previewImg:
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80',
    info: 'Built with LangChain + FastAPI, using Pinecone for vector search and OpenAI embeddings paired with Groq (llama-3.3-70b-versatile) for fast chat responses.',
  },
  {
    title: 'Different FILE TYPES',
    tagline: 'Flexible document ingestion',
    heroImg:
      'https://images.unsplash.com/photo-1568952433726-3896e3881c65?auto=format&fit=crop&w=1200&q=80',
    previewImg:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80',
    info: 'A registry-pattern loader supports 35 file types, with a concurrent bulk-upload endpoint (asyncio.gather + semaphore cap) for fast multi-file ingestion.',
  },
  {
    title: 'CLEAN ARCHITECTURE',
    tagline: 'Production-ready backend structure',
    heroImg:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    previewImg:
      'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=600&q=80',
    info: 'Flat, industry-standard 9-file layout — main, config, models, loader, splitter, retriever, chain, evaluator, vectorstore — separating HTTP routes from business logic.',
  },
  {
    title: 'HYBRID LLM STACK',
    tagline: 'OpenAI embeddings + Groq inference',
    heroImg:
      'https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&w=1200&q=80',
    previewImg:
      'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=600&q=80',
    info: 'OpenAI handles embeddings while Groq powers chat completions — a deliberate choice since Groq has no embeddings endpoint of its own.',
  },
];

const Login = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loggedInUser, setLoggedInUser] = useState(null);

  const [navKey, setNavKey] = useState('home');
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const content = navContent[navKey];
  const slide = slides[index];

  useEffect(() => {
    const t = setInterval(() => goTo((index + 1) % slides.length), 5000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const goTo = (next) => {
    setFade(false);
    setTimeout(() => {
      setIndex(next);
      setFade(true);
    }, 200);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !password) {
      setError('Name and password are required.');
      return;
    }

    setLoading(true);
    try {
      if (name.trim().toLowerCase() !== 'admin') {
        throw new Error('Invalid name. Only "admin" is allowed.');
      }

      setLoggedInUser({ name });
      onLogin && onLogin({ name });
    } catch (err) {
      setError(err?.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100vw',
          height: '100vh',
          bgcolor: 'background.default',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          p: 2,
          overflow: 'hidden',
        }}
      >
        <Paper
          elevation={0}
          sx={{
            bgcolor: 'background.paper',
            width: '100%',
            maxWidth: '1400px',
            height: '95vh',
            maxHeight: '900px',
            borderRadius: RADIUS_OUTER,
            p: { xs: '20px', sm: '28px 36px' },
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 30px 60px rgba(0, 0, 0, 0.12)',
            overflow: 'hidden',
          }}
        >
          {/* ---------------- Navbar ---------------- */}
          <Box
            component="header"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: 52,
              mb: 2,
              flexShrink: 0,
            }}
          >
            <Typography fontWeight={800} fontSize={18} letterSpacing="1.5px">
              RAGCHATBOT
            </Typography>

            <Stack
              component="nav"
              direction="row"
              spacing={3.5}
              sx={{ display: { xs: 'none', lg: 'flex' } }}
            >
              {[
                { key: 'home', label: 'Home' },
                { key: 'getstarted', label: 'Get started' },
                { key: 'about', label: 'About' },
                { key: 'forum', label: 'Forum' },
              ].map((item) => (
                <Link
                  key={item.key}
                  component="button"
                  onClick={() => setNavKey(item.key)}
                  underline="none"
                  sx={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: navKey === item.key ? 'text.primary' : 'text.secondary',
                    transition: 'color 0.2s ease',
                    '&:hover': { color: 'text.primary' },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </Stack>

            <Box sx={{ width: { sm: 220, md: 320 } }} />
          </Box>

          {/* ---------------- Main grid ---------------- */}
          <Grid container spacing={3} sx={{ flex: 1, minHeight: 0, height: 'calc(100% - 60px)' }}>
            {/* ---------------- Left column ---------------- */}
            <Grid item xs={12} md={5.7} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Stack justifyContent="space-between" sx={{ height: '100%' }} spacing={2}>
                <Box sx={{ flex: 1, overflow: 'auto' }}>
                  <Typography fontSize={11} fontWeight={800} letterSpacing="2px" color="text.secondary" mb={2}>
                    {content.subtitle}
                  </Typography>

                  <Typography
                    component="h1"
                    sx={{
                      fontFamily: "'Nunito', 'Plus Jakarta Sans', sans-serif",
                      fontWeight: 900,
                      lineHeight: 1.12,
                      color: 'text.primary',
                      letterSpacing: '-1.2px',
                      textTransform: 'uppercase',
                      fontSize: { xs: 24, sm: 28, md: 'clamp(28px, 2.8vw, 40px)' },
                      transition: 'opacity 0.2s ease',
                    }}
                  >
                    {content.title}
                  </Typography>

                  <Typography fontSize={13} color="text.secondary" fontWeight={500} mt={1.5} sx={{ maxWidth: 460, lineHeight: 1.6 }}>
                    {content.blurb}
                  </Typography>

                  <Box sx={{ mt: 3 }}>
                    <Typography fontSize={12} color="text.secondary" fontWeight={500} mb={0.75}>
                      Don't have an account?
                    </Typography>
                    <Link
                      component="button"
                      underline="always"
                      color="text.primary"
                      fontWeight={700}
                      fontSize={13}
                      sx={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                    >
                      {content.linkLabel} &rarr;
                    </Link>
                  </Box>
                </Box>

                {/* Banner card */}
                <Box
                  sx={{
                    position: 'relative',
                    borderRadius: RADIUS_OUTER,
                    overflow: 'hidden',
                    height: 150,
                    width: '100%',
                    flexShrink: 0,
                    boxShadow: '0 12px 30px rgba(0,0,0,0.08)',
                  }}
                >
                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80"
                    alt="RAGCHATBOT workspace"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: 'grayscale(100%) brightness(0.65)',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      p: { xs: '14px 18px', sm: '18px 24px' },
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: '100px 1fr' },
                      alignItems: 'center',
                      background: 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 100%)',
                      color: '#ffffff',
                    }}
                  >
                    <Typography fontSize={13} fontWeight={700}>
                      About us
                    </Typography>
                    <Typography fontSize={11} lineHeight={1.4} color="#d4d4d8">
                      RAGCHATBOT is an AI chatbot developed by Vaibhav — a retrieval-augmented assistant
                      that answers questions grounded in your own documents.
                    </Typography>
                  </Box>
                </Box>
              </Stack>
            </Grid>

            {/* ---------------- Right hero column ---------------- */}
            <Grid item xs={12} md={6.3} sx={{ height: '100%' }}>
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: RADIUS_OUTER,
                  overflow: 'hidden',
                  height: '100%',
                  minHeight: 400,
                  bgcolor: '#000',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                }}
              >
                <Box
                  component="img"
                  src={slide.heroImg}
                  alt={slide.title}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'grayscale(100%) brightness(0.7)',
                    opacity: fade ? 1 : 0,
                    transition: 'opacity 0.4s ease-in-out',
                  }}
                />

                <Box
                  sx={{
                    position: 'absolute',
                    top: 20,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    textAlign: 'center',
                    color: '#ffffff',
                    pointerEvents: 'none',
                    width: '100%',
                    px: 2,
                  }}
                >
                  <Typography fontSize={11} letterSpacing="2.5px" fontWeight={800} sx={{ textTransform: 'uppercase' }}>
                    {slide.title}
                  </Typography>
                  <Typography fontSize={9} color="#a1a1aa" fontWeight={500} mt="2px">
                    {slide.tagline}
                  </Typography>
                </Box>

                {/* Glassmorphic login form */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '88%',
                    maxWidth: 460,
                    bgcolor: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255, 255, 255, 0.6)',
                    borderRadius: RADIUS_OUTER,
                    p: '20px 24px',
                    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
                  }}
                >
                  <Typography fontSize={14} fontWeight={700} textAlign="center" mb={2}>
                    Login to your account
                  </Typography>

                  {loggedInUser && (
                    <Typography fontSize={12} fontWeight={700} textAlign="center" color="success.main" mb={1}>
                      Welcome, {loggedInUser.name}!
                    </Typography>
                  )}

                  <Box component="form" onSubmit={handleSubmit} noValidate>
                    <Box sx={{ mb: '12px' }}>
                      <Typography
                        component="label"
                        htmlFor="name"
                        sx={{ display: 'block', fontSize: 14, color: 'text.secondary', mb: '4px', fontWeight: 600 }}
                      >
                        Name
                      </Typography>
                      <Box
                        component="input"
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        sx={{
                          width: '100%',
                          border: 'none',
                          borderBottom: '1.5px solid #e2e4e9',
                          py: '5px',
                          fontSize: 14,
                          fontWeight: 600,
                          color: 'text.primary',
                          bgcolor: 'transparent',
                          outline: 'none',
                          fontFamily: 'inherit',
                          transition: 'border-color 0.2s',
                          '&:focus': { borderBottomColor: '#0c0d0e' },
                        }}
                      />
                    </Box>

                    <Box sx={{ mb: '12px' }}>
                      <Typography
                        component="label"
                        htmlFor="password"
                        sx={{ display: 'block', fontSize: 14, color: 'text.secondary', mb: '4px', fontWeight: 600 }}
                      >
                        Password
                      </Typography>
                      <Box
                        sx={{
                          width: '100%',
                          border: 'none',
                          borderBottom: '1.5px solid #e2e4e9',
                          py: '5px',
                          fontSize: 14,
                          fontWeight: 600,
                          color: 'black',
                          bgcolor: 'transparent',
                          outline: 'none',
                          fontFamily: 'inherit',
                          transition: 'border-color 0.2s',
                          display: 'flex',
                          alignItems: 'center',
                          '&:focus-within': { borderBottomColor: '#0c0d0e' },
                        }}
                      >
                        <Box
                          component="input"
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter your password"
                          sx={{
                            flex: 1,
                            border: 'none',
                            outline: 'none',
                            bgcolor: 'transparent',
                            fontSize: 14,
                            fontWeight: 600,
                            color: 'black',
                            fontFamily: 'inherit',
                            py: '5px',
                          }}
                        />
                        <IconButton
                          onClick={handleTogglePassword}
                          size="small"
                          sx={{
                            padding: '2px',
                            color: 'text.secondary',
                            '&:hover': { color: 'text.primary' },
                          }}
                        >
                          {showPassword ? (
                            <VisibilityOff sx={{ fontSize: 18 }} />
                          ) : (
                            <Visibility sx={{ fontSize: 18 }} />
                          )}
                        </IconButton>
                      </Box>
                    </Box>

                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ my: '12px' }}>
                      <Typography color="text.primary" fontSize={11} sx={{ userSelect: 'all' }}>
                        Name: admin
                      </Typography>
                      <Typography color="text.primary" fontSize={11} sx={{ userSelect: 'all' }}>
                        Password: VWInlmeJMgzxiloa6RnHBpwVOoKMaPIz
                      </Typography>
                    </Stack>

                    {error && (
                      <Typography color="error" fontSize={11} mb={1}>
                        {error}
                      </Typography>
                    )}

                    <Button
                      type="submit"
                      fullWidth
                      disabled={loading}
                      disableElevation
                      sx={{
                        bgcolor: 'text.primary',
                        color: '#ffffff',
                        py: '10px',
                        borderRadius: 1.5,
                        fontWeight: 700,
                        fontSize: 12,
                        textTransform: 'none',
                        mb: '12px',
                        '&:hover': { bgcolor: '#22252a' },
                        '&:active': { transform: 'scale(0.98)' },
                      }}
                    >
                      {loading ? 'Logging in…' : 'Login'}
                    </Button>
                  </Box>

                  <Box sx={{ height: 52, borderRadius: RADIUS_SM, overflow: 'hidden' }}>
                    <Box
                      component="img"
                      src={slide.previewImg}
                      alt="Preview"
                      sx={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)' }}
                    />
                  </Box>
                </Box>

                {/* Slider controls */}
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: { xs: 12, md: 18 },
                    left: { xs: 16, md: 22 },
                    right: { xs: 16, md: 22 },
                    color: '#ffffff',
                  }}
                >
                  <Typography
                    fontSize={10}
                    color="#d4d4d8"
                    fontWeight={500}
                    sx={{
                      mb: 0.5,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {slide.info}
                  </Typography>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography fontSize={11} fontWeight={700}>
                      {String(index + 1).padStart(2, '0')}/{String(slides.length).padStart(2, '0')}
                    </Typography>
                    <Stack direction="row" spacing="6px">
                      <IconButton
                        onClick={() => goTo((index - 1 + slides.length) % slides.length)}
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: RADIUS_SM,
                          bgcolor: 'rgba(0, 0, 0, 0.4)',
                          backdropFilter: 'blur(8px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          color: '#ffffff',
                          '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.8)', borderColor: 'rgba(255, 255, 255, 0.4)' },
                        }}
                      >
                        <ArrowBackIosNewIcon sx={{ fontSize: 11 }} />
                      </IconButton>
                      <IconButton
                        onClick={() => goTo((index + 1) % slides.length)}
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: RADIUS_SM,
                          bgcolor: 'rgba(0, 0, 0, 0.4)',
                          backdropFilter: 'blur(8px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          color: '#ffffff',
                          '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.8)', borderColor: 'rgba(255, 255, 255, 0.4)' },
                        }}
                      >
                        <ArrowForwardIosIcon sx={{ fontSize: 11 }} />
                      </IconButton>
                    </Stack>
                  </Stack>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </ThemeProvider>
  );
};

export default Login;