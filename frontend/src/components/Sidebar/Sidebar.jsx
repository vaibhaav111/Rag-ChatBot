import { Box, Drawer, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import UploadIcon from '@mui/icons-material/Upload';
import HomeIcon from '@mui/icons-material/Home';
import DescriptionIcon from '@mui/icons-material/Description';
import InfoIcon from '@mui/icons-material/Info';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { IconButton } from '@mui/material';

export const SIDEBAR_WIDTH = 240;

const navItems = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'upload', label: 'Upload Files', icon: UploadIcon },
  { id: 'files', label: 'My Files', icon: DescriptionIcon },
  { id: 'about', label: 'About Tool', icon: InfoIcon },
];

const NewChatButton = ({ onClick }) => {
  return (
    <Box
      component="button"
      onClick={onClick}
      sx={{
        width: '100%',
        bgcolor: 'custom.actionBg',
        border: '1px solid',
        borderColor: 'custom.actionBorder',
        color: 'custom.textLight',
        padding: '10px 14px',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        fontSize: '0.9rem',
        fontWeight: 600,
        cursor: 'pointer',
        marginBottom: '12px',
        transition: 'background 0.2s',
        fontFamily: 'inherit',
        '&:hover': { bgcolor: 'custom.actionBorder' },
      }}
    >
      <AddIcon sx={{ fontSize: 16 }} />
      <span>New Chat</span>
    </Box>
  );
};

const NavItem = ({ item, active, onClick }) => {
  const Icon = item.icon;
  return (
    <Box
      component="a"
      href="#"
      onClick={(e) => { e.preventDefault(); onClick(item.id); }}
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '10px 12px',
        borderRadius: '10px',
        color: active ? 'custom.accentGreenStrong' : 'custom.textMuted',
        textDecoration: 'none',
        fontSize: '0.9rem',
        fontWeight: active ? 700 : 500,
        cursor: 'pointer',
        transition: 'all 0.2s',
        marginBottom: '4px',
        bgcolor: active ? 'custom.sidebarItemActive' : 'transparent',
        '&:hover': {
          bgcolor: active ? 'custom.sidebarItemActive' : 'custom.sidebarItemHover',
          color: active ? 'custom.accentGreenStrong' : 'custom.textLight',
        },
        '&::before': active
          ? {
              content: '""',
              position: 'absolute',
              left: 0,
              top: '20%',
              bottom: '20%',
              width: '3px',
              borderRadius: '3px',
              bgcolor: 'custom.accentGreenStrong',
            }
          : undefined,
      }}
    >
      <Icon sx={{ fontSize: 18 }} />
      <Typography component="span" sx={{ fontSize: 'inherit', fontWeight: 'inherit', color: 'inherit' }}>
        {item.label}
      </Typography>
      {active && (
        <Box
          sx={{
            ml: 'auto',
            width: 6,
            height: 6,
            borderRadius: '50%',
            bgcolor: 'custom.accentGreenStrong',
            flexShrink: 0,
          }}
        />
      )}
    </Box>
  );
};

const SidebarContent = ({
  page,
  onNavigate,
  historyGroups,
  onOpenSettings,
  onLogoutClick,
  activeConversationId,
  onSelectConversation,
  onDeleteConversation,
  onNewChat,
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        width: '100%',
        boxSizing: 'border-box',
        bgcolor: 'custom.sidebarBg',
      }}
    >
      {/* Header - Fixed */}
      <Box
        sx={{
          padding: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid',
          borderColor: 'custom.sidebarBorder',
          flexShrink: 0,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          <Box
            sx={{
              width: 26,
              height: 26,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2px',
              flexShrink: 0,
            }}
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <Box
                key={i}
                sx={{
                  bgcolor: '#fff',
                  borderRadius: '50%',
                  opacity: i % 2 === 0 ? 0.3 : 1,
                }}
              />
            ))}
          </Box>
          <Typography
            sx={{
              fontSize: '1rem',
              fontWeight: 700,
              color: 'custom.textLight',
              letterSpacing: '0.3px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            RAG Chatbot
          </Typography>
        </Box>
        <MoreHorizIcon sx={{ color: 'custom.navText', cursor: 'pointer', fontSize: 18, flexShrink: 0 }} />
      </Box>

      {/* Fixed Content (Non-scrollable) */}
      <Box
        sx={{
          flexShrink: 0,
          padding: '12px 10px 0 10px',
        }}
      >
        <NewChatButton onClick={onNewChat} />

        <Box component="nav" sx={{ mb: '16px' }}>
          {navItems.map((item) => (
            <NavItem key={item.id} item={item} active={page === item.id} onClick={onNavigate} />
          ))}
        </Box>
      </Box>

      {/* Chat Section - Heading fixed, list scrollable */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
          padding: '0 10px 12px 10px',
        }}
      >
        {/* Chats Heading - Fixed */}
        {/* <Typography
          sx={{
            color: 'custom.navText',
            fontSize: '0.7rem',
            fontWeight: 700,
            padding: '8px 8px 6px 8px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            flexShrink: 0,
          }}
        >
          Chats
        </Typography> */}

        {/* Chat List - Scrollable */}
        <Box
          sx={{
            flex: 1,
            overflowY: 'auto',
            minHeight: 0,
            '&::-webkit-scrollbar': { width: 4 },
            '&::-webkit-scrollbar-thumb': { bgcolor: '#333', borderRadius: '4px' },
            '&::-webkit-scrollbar-track': { bgcolor: 'transparent' },
          }}
        >
          {(!historyGroups || historyGroups.length === 0) && (
            <Typography sx={{ fontSize: '0.75rem', color: '#52525b', px: 1, py: 1 }}>
              No conversations yet.
            </Typography>
          )}

          {historyGroups?.map((group) => (
            <Box key={group.title}>
              <Typography sx={{ fontSize: '0.7rem', fontWeight: 600, color: '#52525b', padding: '8px 8px 4px 8px' }}>
                {group.title}
              </Typography>
              {group.items.map((item) => {
                const isActive = item.id === activeConversationId;
                return (
                  <Box
                    key={item.id}
                    onClick={() => onSelectConversation && onSelectConversation(item.id)}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '9px 10px',
                      borderRadius: '10px',
                      color: isActive ? 'custom.textLight' : 'custom.textMuted',
                      bgcolor: isActive ? 'custom.sidebarItemActive' : 'transparent',
                      fontSize: '0.85rem',
                      fontWeight: 500,
                      cursor: 'pointer',
                      marginBottom: '4px',
                      '&:hover': { bgcolor: 'custom.sidebarItemHover', color: 'custom.textLight' },
                      '&:hover .conv-delete-btn': { opacity: 1 },
                    }}
                  >
                    <ChatBubbleOutlineIcon sx={{ fontSize: 15, flexShrink: 0 }} />
                    <Typography
                      component="span"
                      sx={{
                        fontSize: 'inherit',
                        color: 'inherit',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <IconButton
                      className="conv-delete-btn"
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteConversation && onDeleteConversation(item.id);
                      }}
                      sx={{
                        opacity: 0,
                        color: 'inherit',
                        flexShrink: 0,
                        padding: '4px',
                        '&:hover': { color: '#f87171' },
                      }}
                    >
                      <DeleteOutlineIcon sx={{ fontSize: 14 }} />
                    </IconButton>
                  </Box>
                );
              })}
            </Box>
          ))}
        </Box>
      </Box>

      {/* Bottom: Settings + Logout - Fixed */}
      <Box
        sx={{
          borderTop: '1px solid',
          borderColor: 'custom.sidebarBorder',
          padding: '10px',
          flexShrink: 0,
        }}
      >
        <NavItem
          item={{ id: 'settings', label: 'Settings', icon: SettingsIcon }}
          active={false}
          onClick={onOpenSettings}
        />
        <Box
          onClick={onLogoutClick}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 12px',
            borderRadius: '10px',
            color: '#f87171',
            fontSize: '0.9rem',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.2s',
            '&:hover': { bgcolor: 'rgba(248,113,113,0.1)' },
          }}
        >
          <LogoutIcon sx={{ fontSize: 18 }} />
          <span>Logout</span>
        </Box>
      </Box>
    </Box>
  );
};

const Sidebar = ({
  page,
  onNavigate,
  mobileOpen = false,
  onClose,
  historyGroups,
  onOpenSettings,
  onLogoutClick,
  activeConversationId,
  onSelectConversation,
  onDeleteConversation,
  onNewChat,
}) => {
  return (
    <>
      {/* Desktop / tablet: permanent sidebar */}
      <Box
        component="nav"
        sx={{
          display: { xs: 'none', md: 'flex' },
          width: SIDEBAR_WIDTH,
          minWidth: SIDEBAR_WIDTH,
          maxWidth: SIDEBAR_WIDTH,
          height: '100vh',
          borderRight: '1px solid #222',
          flexShrink: 0,
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        <SidebarContent
          page={page}
          onNavigate={onNavigate}
          historyGroups={historyGroups}
          onOpenSettings={onOpenSettings}
          onLogoutClick={onLogoutClick}
          activeConversationId={activeConversationId}
          onSelectConversation={onSelectConversation}
          onDeleteConversation={onDeleteConversation}
          onNewChat={onNewChat}
        />
      </Box>

      {/* Mobile: temporary drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: SIDEBAR_WIDTH,
            bgcolor: 'custom.sidebarBg',
          },
        }}
      >
        <SidebarContent
          page={page}
          onNavigate={(id) => { onNavigate(id); onClose && onClose(); }}
          historyGroups={historyGroups}
          onOpenSettings={() => { onOpenSettings(); onClose && onClose(); }}
          onLogoutClick={() => { onLogoutClick(); onClose && onClose(); }}
          activeConversationId={activeConversationId}
          onSelectConversation={(id) => { onSelectConversation && onSelectConversation(id); onClose && onClose(); }}
          onDeleteConversation={onDeleteConversation}
          onNewChat={() => { onNewChat && onNewChat(); onClose && onClose(); }}
        />
      </Drawer>
    </>
  );
};

export default Sidebar;