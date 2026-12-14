import { Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './pages/Login.jsx';
import ChatShell from './pages/ChatShell.jsx';
import NotFoundPage from './pages/errors/NotFoundPage.jsx';
import ForbiddenPage from './pages/errors/ForbiddenPage.jsx';
import ServerErrorPage from './pages/errors/ServerErrorPage.jsx';
import ServiceUnavailablePage from './pages/errors/ServiceUnavailablePage.jsx';
import useAppAuth from './hooks/useAppAuth.js';
import useAuthToken from './hooks/useAuthToken.js';

const App = () => {
  const { isAuthenticated, login, logout } = useAppAuth();
  const [, setToken] = useAuthToken();

  const handleLogin = ({ name, apiKey }) => {
    login({ name });
    // The demo password doubles as the backend API key, so signing in
    // immediately authenticates chat requests too.
    if (apiKey) setToken(apiKey);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      <Routes>
        {/* Login is the first page a signed-out visitor sees. */}
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/chat" replace /> : <Login onLogin={handleLogin} />}
        />

        <Route
          path="/chat/*"
          element={isAuthenticated ? <ChatShell onLogout={handleLogout} /> : <Navigate to="/login" replace />}
        />

        <Route path="/" element={<Navigate to={isAuthenticated ? '/chat' : '/login'} replace />} />

        {/* Status / error pages */}
        <Route path="/403" element={<ForbiddenPage />} />
        <Route path="/500" element={<ServerErrorPage />} />
        <Route path="/503" element={<ServiceUnavailablePage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
        toastStyle={{
          fontFamily: 'Nunito, sans-serif',
          fontWeight: 600,
          fontSize: '0.85rem',
          borderRadius: 10,
        }}
      />
    </>
  );
};

export default App;
