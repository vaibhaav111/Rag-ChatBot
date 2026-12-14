import { useMemo, useState, useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { toast } from 'react-toastify';
import Sidebar from '../components/Sidebar/Sidebar.jsx';
import TopBar from '../components/TopBar/TopBar.jsx';
import WelcomeSection from '../components/Welcome/WelcomeSection.jsx';
import ChatFeed from '../components/Chat/ChatFeed.jsx';
import InputBar from '../components/InputBar/InputBar.jsx';
import AuthGate from '../components/Chat/AuthGate.jsx';
import UploadPage from '../components/Pages/UploadPage.jsx';
import FilesPage from '../components/Pages/FilesPage.jsx';
import AboutPage from '../components/Pages/AboutPage.jsx';
import ApiKeyDialog from '../components/Settings/ApiKeyDialog.jsx';
import ConfirmDialog from '../components/common/ConfirmDialog.jsx';
import useAuthToken from '../hooks/useAuthToken.js';
import useHealthStatus from '../hooks/useHealthStatus.js';
import {
  chatQueryStream,
  listDocuments,
  listConversations,
  getConversationMessages,
  deleteConversation,
} from '../api/endpoints.js';

let idCounter = 0;
const nextId = () => `msg-${Date.now()}-${idCounter++}`;

const ChatShell = ({ onLogout }) => {
  const [page, setPage] = useState('home'); // 'home' | 'upload' | 'files' | 'about'
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [clearChatDialogOpen, setClearChatDialogOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [files, setFiles] = useState([]);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [activeConversationId, setActiveConversationId] = useState(() => `conv-${Date.now()}`);
  const [conversations, setConversations] = useState([]);
  const [conversationLoading, setConversationLoading] = useState(false);
  const [deleteConvId, setDeleteConvId] = useState(null);
  const [deletingConv, setDeletingConv] = useState(false);

  const [token, setToken] = useAuthToken();
  const healthStatus = useHealthStatus();
  const isAuthenticatedWithApi = !!token;

  const refreshConversations = () => {
    listConversations()
      .then((res) => {
        setConversations(res.data?.conversations || []);
      })
      .catch(() => {});
  };

  useEffect(() => {
    if (!isAuthenticatedWithApi) return;
    refreshConversations();
  }, [isAuthenticatedWithApi]);

  const historyGroups = useMemo(() => {
    if (!conversations.length) return [];
    return [
      {
        title: 'Chats',
        items: conversations.map((c) => ({ id: c.conversation_id, title: c.title })),
      },
    ];
  }, [conversations]);

  const handleNavigate = (id) => setPage(id);

  const handleNewChat = () => {
    setActiveConversationId(`conv-${Date.now()}`);
    setMessages([]);
    setPage('home');
  };

  const handleSelectConversation = async (conversationId) => {
    if (!isAuthenticatedWithApi) {
      toast.info('Please authenticate with the API key first.');
      setSettingsOpen(true);
      return;
    }
    setConversationLoading(true);
    try {
      const res = await getConversationMessages(conversationId);
      const loaded = (res.data?.messages || []).map((m) => ({
        id: nextId(),
        role: m.role === 'human' ? 'user' : 'assistant',
        content: m.content,
      }));
      setActiveConversationId(conversationId);
      setMessages(loaded);
      setPage('home');
    } catch (err) {
      toast.error(err.friendlyMessage || 'Failed to load conversation.');
    } finally {
      setConversationLoading(false);
    }
  };

  const requestDeleteConversation = (conversationId) => setDeleteConvId(conversationId);

  const confirmDeleteConversation = async () => {
    if (!deleteConvId) return;
    setDeletingConv(true);
    try {
      await deleteConversation(deleteConvId);
      setConversations((prev) => prev.filter((c) => c.conversation_id !== deleteConvId));
      if (deleteConvId === activeConversationId) {
        handleNewChat();
      }
      toast.success('Conversation deleted.');
    } catch (err) {
      toast.error(err.friendlyMessage || 'Failed to delete conversation.');
    } finally {
      setDeletingConv(false);
      setDeleteConvId(null);
    }
  };

  const handleSend = async (text) => {
    if (!isAuthenticatedWithApi) {
      toast.info('Please authenticate with the API key first.');
      setSettingsOpen(true);
      return;
    }

    if (page !== 'home') setPage('home');

    const userMsg = { id: nextId(), role: 'user', content: text };
    const pendingId = nextId();
    // loading stays true only until the first chunk arrives — once text
    // starts streaming in we want the bubble to render normally, not show
    // a loading spinner over live text.
    const pendingMsg = { id: pendingId, role: 'assistant', content: '', loading: true };

    setMessages((prev) => [...prev, userMsg, pendingMsg]);
    setIsSending(true);

    try {
      let firstChunkReceived = false;

      await chatQueryStream(
        { query: text, conversationId: activeConversationId },
        (chunk) => {
          firstChunkReceived = true;
          setMessages((prev) =>
            prev.map((m) =>
              m.id === pendingId ? { ...m, content: m.content + chunk, loading: false } : m
            )
          );
        },
        ({ sources }) => {
          setMessages((prev) =>
            prev.map((m) => (m.id === pendingId ? { ...m, sources, loading: false } : m))
          );
          // This exchange just created/updated the session on the backend —
          // refresh the sidebar list so it shows up (or moves to the top).
          refreshConversations();
        }
      );

      if (!firstChunkReceived) {
        // Stream completed with no chunks (e.g. empty answer) — clear loading state.
        setMessages((prev) =>
          prev.map((m) => (m.id === pendingId ? { ...m, loading: false } : m))
        );
      }
    } catch (err) {
      const message = err.friendlyMessage || err.message || 'Request failed.';
      setMessages((prev) =>
        prev.map((m) =>
          m.id === pendingId ? { ...m, content: '', loading: false, error: message } : m
        )
      );
      toast.error(message);
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticatedWithApi) return;
    listDocuments()
      .then((res) => {
        const docs = (res.data?.documents || []).map((d) => ({
          id: d.document_id,
          name: d.filename,
          size: 0, // backend doesn't return size — see note below
        }));
        setFiles(docs);
      })
      .catch(() => {});
  }, [isAuthenticatedWithApi]);

  const handlePromptSelect = (text) => {
    if (!isAuthenticatedWithApi) {
      toast.info('Please authenticate with the API key first.');
      setSettingsOpen(true);
      return;
    }
    setInputValue(text);
    handleSend(text);
  };

  const handleUploaded = (newFiles) => {
    setFiles((prev) => [...newFiles, ...prev]);
  };

  const requestClearChat = () => setClearChatDialogOpen(true);
  const confirmClearChat = () => {
    setMessages([]);
    setClearChatDialogOpen(false);
    toast.success('Chat cleared.');
  };

  const requestLogout = () => setLogoutDialogOpen(true);
  const confirmLogout = () => {
    setToken('');
    setMessages([]);
    setConversations([]);
    setActiveConversationId(`conv-${Date.now()}`);
    setPage('home');
    setLogoutDialogOpen(false);
    onLogout && onLogout();
    toast.success('Logged out successfully.');
  };

  const hasConversation = messages.length > 0;

  return (
    <Box sx={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <Sidebar
        page={page}
        onNavigate={handleNavigate}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        historyGroups={historyGroups}
        onOpenSettings={() => setSettingsOpen(true)}
        onLogoutClick={requestLogout}
        activeConversationId={activeConversationId}
        onSelectConversation={handleSelectConversation}
        onDeleteConversation={requestDeleteConversation}
        onNewChat={handleNewChat}
      />

      <Box
        component="main"
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          minWidth: 0,
          background:
            'radial-gradient(circle at 10% 10%, #eefcee 0%, #ffffff 40%, #f4f4f6 100%)',
          color: 'custom.textDark',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <TopBar
          onMenuClick={() => setMobileOpen(true)}
          onClearChat={requestClearChat}
          hasConversation={page === 'home' && hasConversation}
          healthStatus={healthStatus}
        />

        {page === 'home' && (
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              padding: { xs: '20px 16px', sm: '20px 32px' },
              overflow: 'hidden',
              width: '100%',
              position: 'relative',
            }}
          >
            {!isAuthenticatedWithApi && <AuthGate onOpenSettings={() => setSettingsOpen(true)} />}

            {conversationLoading ? (
              <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'custom.textMuted', fontSize: '0.9rem' }}>
                Loading conversation...
              </Box>
            ) : hasConversation ? (
              <ChatFeed messages={messages} />
            ) : (
              <WelcomeSection onPromptSelect={handlePromptSelect} />
            )}

            <InputBar
              value={inputValue}
              onChange={setInputValue}
              onSubmit={handleSend}
              onAttachClick={() => setPage('upload')}
              disabled={isSending}
            />
          </Box>
        )}

        {page === 'upload' && <UploadPage onUploaded={handleUploaded} />}
        {page === 'files' && <FilesPage files={files} setFiles={setFiles} />}
        {page === 'about' && <AboutPage />}
      </Box>

      <ApiKeyDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        token={token}
        onSaveToken={setToken}
      />

      <ConfirmDialog
        open={clearChatDialogOpen}
        title="Clear this chat?"
        message="All messages in the current conversation will be removed. This cannot be undone."
        confirmText="Clear Chat"
        confirmColor="error"
        onConfirm={confirmClearChat}
        onClose={() => setClearChatDialogOpen(false)}
      />

      <ConfirmDialog
        open={!!deleteConvId}
        title="Delete this conversation?"
        message="This chat and all its messages will be permanently deleted. This cannot be undone."
        confirmText="Delete"
        confirmColor="error"
        loading={deletingConv}
        onConfirm={confirmDeleteConversation}
        onClose={() => (!deletingConv ? setDeleteConvId(null) : null)}
      />

      <ConfirmDialog
        open={logoutDialogOpen}
        title="Log out?"
        message="You'll need to sign in again to continue using the chatbot."
        confirmText="Logout"
        confirmColor="error"
        onConfirm={confirmLogout}
        onClose={() => setLogoutDialogOpen(false)}
      />
    </Box>
  );
};

export default ChatShell;