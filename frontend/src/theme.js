import { createTheme } from '@mui/material/styles';

export const getMuiTheme = (mode) => {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? '#818cf8' : '#4f46e5', // Elegant Indigo/Violet
        light: isDark ? '#a5b4fc' : '#6366f1',
        dark: isDark ? '#4f46e5' : '#3730a3',
        contrastText: '#ffffff',
      },
      secondary: {
        main: isDark ? '#fb7185' : '#f43f5e', // Vibrant premium Rose/Coral
        light: isDark ? '#fca5a5' : '#fda4af',
        dark: isDark ? '#e11d48' : '#be123c',
        contrastText: '#ffffff',
      },
      background: {
        default: isDark ? '#0b0f19' : '#f8fafc', // Modern deep slate vs crisp slate-50
        paper: isDark ? '#111827' : '#ffffff',   // Sleek Card backgrounds
      },
      text: {
        primary: isDark ? '#f3f4f6' : '#1f2937',  // High contrast text
        secondary: isDark ? '#9ca3af' : '#4b5563',
      },
      divider: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontWeight: 800, letterSpacing: '-0.025em' },
      h2: { fontWeight: 700, letterSpacing: '-0.02em' },
      h3: { fontWeight: 700, letterSpacing: '-0.015em' },
      h4: { fontWeight: 600 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      body1: { lineHeight: 1.6 },
      body2: { lineHeight: 1.6 },
      button: {
        textTransform: 'none',
        fontWeight: 600,
        borderRadius: '12px',
      },
    },
    shape: {
      borderRadius: 12, // Modern premium rounded corners
    },
    shadows: [
      'none',
      '0px 2px 8px rgba(0, 0, 0, 0.04)',
      '0px 4px 16px rgba(0, 0, 0, 0.06)',
      '0px 6px 20px rgba(0, 0, 0, 0.08)',
      '0px 8px 24px rgba(0, 0, 0, 0.10)',
      '0px 10px 30px rgba(0, 0, 0, 0.12)',
      ...Array(19).fill('none'), // Fill standard MUI array length
    ],
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '12px',
            padding: '8px 20px',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: 'none',
            '&:hover': {
              boxShadow: '0px 4px 12px rgba(99, 102, 241, 0.15)',
              transform: 'translateY(-1px)',
            },
          },
          containedPrimary: {
            background: isDark
              ? 'linear-gradient(135deg, #818cf8 0%, #6366f1 100%)'
              : 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
          },
          containedSecondary: {
            background: isDark
              ? 'linear-gradient(135deg, #fb7185 0%, #f43f5e 100%)'
              : 'linear-gradient(135deg, #f43f5e 0%, #ec4899 100%)',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: '16px',
            backgroundImage: 'none',
            border: isDark ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid rgba(0, 0, 0, 0.04)',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: isDark 
              ? '0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.3)'
              : '0 10px 25px -5px rgba(0, 0, 0, 0.03), 0 8px 10px -6px rgba(0, 0, 0, 0.03)',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: isDark 
                ? '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.5)'
                : '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.08)',
            },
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
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: '10px',
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.01)',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: isDark ? '#818cf8' : '#4f46e5',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: isDark ? '#818cf8' : '#4f46e5',
              borderWidth: '2px',
            },
          },
          notchedOutline: {
            borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)',
            transition: 'border-color 0.2s',
          },
        },
      },
    },
  });
};
