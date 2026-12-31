import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: { main: '#5B5BD6', contrastText: '#fff' },
    text: { primary: '#212B36', secondary: '#637381', disabled: '#919EAB' },
    divider: 'rgba(145, 158, 171, 0.2)',
  },
  typography: {
    fontFamily: '"Public Sans", sans-serif',
    button: { textTransform: 'none', fontWeight: 700, fontSize: 15 },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { minHeight: 48, paddingInline: 16 } },
    },
    MuiStepLabel: {
      styleOverrides: {
        label: { fontWeight: 500, '&.Mui-active, &.Mui-completed': { fontWeight: 700 } },
      },
    },
    MuiStepConnector: { styleOverrides: { line: { borderColor: '#F0F1F3' } } },
    MuiSwitch: {
      styleOverrides: {
        root: { width: 33, height: 20, padding: 0, marginRight: 10 },
        switchBase: {
          padding: 3,
          '&.Mui-checked': { transform: 'translateX(13px)', color: '#fff' },
          '&.Mui-checked + .MuiSwitch-track': { opacity: 1 },
        },
        thumb: { width: 14, height: 14, boxShadow: 'none' },
        track: { borderRadius: 10, opacity: 1, backgroundColor: '#919EAB' },
      },
    },
    MuiFormControlLabel: { styleOverrides: { root: { marginLeft: 0 }, label: { fontSize: 14 } } },
    MuiStepIcon: {
      styleOverrides: {
        root: {
          color: '#DFE3E8',
          '& .MuiStepIcon-text': { fill: '#637381', fontWeight: 700 },
          '&.Mui-active .MuiStepIcon-text': { fill: '#fff' },
        },
      },
    },
  },
})
