import { createTheme, alpha } from '@mui/material/styles';

// Minimal UI 配色
const PRIMARY = {
  lighter: '#C8FAD6',
  light: '#5BE49B',
  main: '#00A76F',
  dark: '#007867',
  darker: '#004B50',
  contrastText: '#FFFFFF',
};

const SECONDARY = {
  lighter: '#EFD6FF',
  light: '#C684FF',
  main: '#8E33FF',
  dark: '#5119B7',
  darker: '#27097A',
  contrastText: '#FFFFFF',
};

const INFO = {
  lighter: '#CAFDF5',
  light: '#61F3F3',
  main: '#00B8D9',
  dark: '#006C9C',
  darker: '#003768',
  contrastText: '#FFFFFF',
};

const SUCCESS = {
  lighter: '#D3FCD2',
  light: '#77ED8B',
  main: '#22C55E',
  dark: '#118D57',
  darker: '#065E49',
  contrastText: '#FFFFFF',
};

const WARNING = {
  lighter: '#FFF5CC',
  light: '#FFD666',
  main: '#FFAB00',
  dark: '#B76E00',
  darker: '#7A4100',
  contrastText: '#212B36',
};

const ERROR = {
  lighter: '#FFE9D5',
  light: '#FFAC82',
  main: '#FF5630',
  dark: '#B71D18',
  darker: '#7A0916',
  contrastText: '#FFFFFF',
};

const GREY = {
  0: '#FFFFFF',
  100: '#F9FAFB',
  200: '#F4F6F8',
  300: '#DFE3E8',
  400: '#C4CDD5',
  500: '#919EAB',
  600: '#637381',
  700: '#454F5B',
  800: '#212B36',
  900: '#161C24',
};

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: PRIMARY,
    secondary: SECONDARY,
    info: INFO,
    success: SUCCESS,
    warning: WARNING,
    error: ERROR,
    grey: GREY,
    text: {
      primary: GREY[800],
      secondary: GREY[600],
      disabled: GREY[500],
    },
    background: {
      paper: '#FFFFFF',
      default: '#F9FAFB',
    },
    action: {
      active: GREY[600],
      hover: alpha(GREY[500], 0.08),
      selected: alpha(GREY[500], 0.16),
      disabled: alpha(GREY[500], 0.8),
      disabledBackground: alpha(GREY[500], 0.24),
      focus: alpha(GREY[500], 0.24),
    },
    divider: alpha(GREY[500], 0.2),
  },
  typography: {
    fontFamily: '"Public Sans", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.25,
    },
    h2: {
      fontWeight: 700,
      fontSize: '2rem',
      lineHeight: 1.3,
    },
    h3: {
      fontWeight: 700,
      fontSize: '1.5rem',
      lineHeight: 1.4,
    },
    h4: {
      fontWeight: 700,
      fontSize: '1.25rem',
      lineHeight: 1.5,
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.125rem',
      lineHeight: 1.5,
    },
    h6: {
      fontWeight: 600,
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    subtitle1: {
      fontWeight: 600,
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    subtitle2: {
      fontWeight: 600,
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.5,
    },
    button: {
      fontWeight: 700,
      fontSize: '0.875rem',
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 8,
  },
  shadows: [
    'none',
    '0px 1px 2px 0px rgba(145, 158, 171, 0.16)',
    '0px 1px 2px 0px rgba(145, 158, 171, 0.20)',
    '0px 1px 5px 0px rgba(145, 158, 171, 0.20)',
    '0px 2px 4px 0px rgba(145, 158, 171, 0.20)',
    '0px 3px 6px 0px rgba(145, 158, 171, 0.20)',
    '0px 4px 8px 0px rgba(145, 158, 171, 0.20)',
    '0px 8px 16px 0px rgba(145, 158, 171, 0.20)',
    '0px 12px 24px -4px rgba(145, 158, 171, 0.12)',
    '0px 16px 32px -4px rgba(145, 158, 171, 0.12)',
    '0px 20px 40px -4px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
    '0px 24px 48px 0px rgba(145, 158, 171, 0.12)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
        contained: {
          '&:hover': {
            boxShadow: '0 8px 16px 0 rgba(0,167,111,0.24)',
          },
        },
        containedPrimary: {
          '&:hover': {
            backgroundColor: PRIMARY.dark,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0px 12px 24px -4px rgba(145, 158, 171, 0.12)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottomColor: alpha(GREY[500], 0.2),
        },
        head: {
          backgroundColor: GREY[200],
          fontWeight: 600,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: 'none',
        },
      },
    },
  },
});

export default theme;
