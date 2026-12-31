import { Alert, Box, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { useState, type FormEvent } from 'react'
import { login, notConfigured } from '../firebase'

// Conta pública de demonstração: fica visível de propósito para quem visita o portfólio.
const demo = { email: 'demo@teamflow.com', password: 'teamflow123' }

export function Login() {
  const [email, setEmail] = useState(demo.email)
  const [password, setPassword] = useState(demo.password)
  const [error, setError] = useState(notConfigured)
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!email.trim() || !password) return setError('Informe o e-mail e a senha.')
    setError('')
    setLoading(true)
    try {
      await login(email.trim(), password)
    } catch (e) {
      console.error(e)
      setError('Não foi possível entrar. Confira o e-mail e a senha.')
      setLoading(false)
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 2, bgcolor: '#F4F6F8' }}>
      <Paper variant="outlined" sx={{ width: '100%', maxWidth: 400, p: 4, borderRadius: 2 }}>
        <Stack component="form" noValidate onSubmit={onSubmit} spacing={2.5}>
          <Box component="img" src="/logo.svg" alt="TeamFlow" sx={{ height: 36, alignSelf: 'center' }} />
          <Typography component="h1" sx={{ fontSize: 22, fontWeight: 700, textAlign: 'center' }}>Entrar</Typography>
          <Alert severity="info">Acesso de demonstração já preenchido. É só clicar em Entrar.</Alert>
          <TextField label="E-mail" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField label="Senha" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <Alert severity="error">{error}</Alert>}
          <Button type="submit" variant="contained" loading={loading}>Entrar</Button>
        </Stack>
      </Paper>
    </Box>
  )
}
