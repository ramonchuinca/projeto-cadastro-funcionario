import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import PersonIcon from '@mui/icons-material/Person'
import { Avatar, Box, Button, ButtonBase, Typography } from '@mui/material'
import { Link, Outlet } from 'react-router-dom'
import { logout } from './firebase'

export function Layout() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Box
        component="nav"
        sx={{ width: 277, flexShrink: 0, p: 2, borderRight: '1px dashed', borderColor: 'divider', display: { xs: 'none', md: 'block' } }}
      >
        <Box component="img" src="/logo.svg" alt="TeamFlow" sx={{ height: 30, ml: 1.5, mb: 2 }} />
        <ButtonBase
          component={Link}
          to="/colaboradores"
          sx={{ width: '100%', gap: 2, px: 1.5, py: 1, borderRadius: 1, color: 'text.secondary', justifyContent: 'flex-start' }}
        >
          <PersonIcon sx={{ fontSize: 20, bgcolor: '#DFE3E8', borderRadius: 0.5 }} />
          <Typography sx={{ flexGrow: 1, textAlign: 'left', fontSize: 14, fontWeight: 500 }}>Colaboradores</Typography>
          <ChevronRightIcon fontSize="small" />
        </ButtonBase>
      </Box>
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Box component="header" sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', px: { xs: 2, md: 5 }, py: 1.5 }}>
          <Box component="img" src="/logo.svg" alt="TeamFlow" sx={{ height: 30, mr: 'auto', display: { md: 'none' } }} />
          <Button color="inherit" onClick={logout} sx={{ mr: 1.5 }}>Sair</Button>
          <Avatar alt="Usuário" />
        </Box>
        <Box component="main" sx={{ px: { xs: 2, md: 5.25 }, py: 3 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}
