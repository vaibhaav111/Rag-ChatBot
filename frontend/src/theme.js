import { createTheme } from '@mui/material/styles';

// Colors pulled directly from the original HTML/CSS templates
// (chat UI template + 404/error page template).
const colors = {
  bgDark: '#121214',
  sidebarBg: '#18181b',
  sidebarItemHover: '#27272a',
  sidebarItemActive: 'rgba(34,197,94,0.14)',
  sidebarBorder: '#222222',
  textMuted: '#a1a1aa',
  textLight: '#f4f4f5',
  textDark: '#18181b',

  // Primary accent is green everywhere (no purple).
  accentGreenStrong: '#22c55e',
  accentGreenStrongHover: '#16a34a',
  accentGreen: '#d9f99d',
  accentGreenHover: '#bef264',

  borderColor: '#27272a',
  actionBg: '#232326',
  actionBorder: '#2d2d30',
  heroSubtitle: '#64748b',
  cardBorder: '#e4e4e7',
  cardBorderHover: '#cbd5e1',
  cardTitle: '#09090b',
  cardDesc: '#94a3b8',
  inputBarBg: 'rgba(236,236,238,0.9)',
  inputLeftIconBg: '#3f3f46',
  inputLeftIconBgHover: '#52525b',
  placeholderColor: '#71717a',
  fileBorder: '#e8e8ec',
  fileBg: '#f8f8fa',
  emptyText: '#94a3b8',
  navText: '#71717a',

  // Error / status pages (matches the provided 404 template).
  errorBg: '#d3d7dc',
  errorInk: '#0c0d0e',
  errorMuted: '#6c727f',
  errorLime: '#ccff00',
  errorPill: '#eaecef',
};

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: colors.accentGreenStrong,
      dark: colors.accentGreenStrongHover,
    },
    secondary: {
      main: colors.accentGreen,
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff',
    },
    text: {
      primary: colors.textDark,
      secondary: colors.heroSubtitle,
    },
    custom: colors,
  },
  shape: {
    borderRadius: 10,
  },
  typography: {
    fontFamily: [
      'Nunito',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      'sans-serif',
    ].join(','),
    fontWeightMedium: 600,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        'html, body, #root': {
          width: '100%',
          height: '100%',
        },
        body: {
          overflow: 'hidden',
        },
      },
    },
    MuiButtonBase: {
      defaultProps: {
        disableRipple: false,
      },
    },
  },
});

export default theme;
export { colors };
