import { Alert, Box, Button, Divider, Paper, Stack, TextField, Typography } from '@mui/material'
import { useState, type FormEvent } from 'react'
import { login, notConfigured, register, resetPassword } from '../firebase'

// Conta pública de demonstração, para quem visita o portfólio.
const demo = { email: 'demo@teamflow.com', password: 'teamflow123' }

const errors: Record<string, string> = {
  'auth/invalid-credential': 'E-mail ou senha incorretos.',
  'auth/invalid-email': 'E-mail inválido.',
  'auth/email-already-in-use': 'Já existe uma conta com esse e-mail.',
  'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
  'auth/too-many-requests': 'Muitas tentativas. Aguarde um pouco e tente de novo.',
}

export function Login() {
  const [signingUp, setSigningUp] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(notConfigured)
  const [loading, setLoading] = useState(false)

  const [notice, setNotice] = useState('')

  async function run(action: () => Promise<void>) {
    setError('')
    setNotice('')
    setLoading(true)
    try {
      await action()
    } catch (e) {
      console.error(e)
      setError(errors[(e as { code?: string }).code ?? ''] ?? 'Não foi possível concluir. Tente novamente.')
      setLoading(false)
    }
  }

  function onForgotPassword() {
    const address = email.trim()
    setNotice('')
    if (!address) return setError('Digite seu e-mail para recuperar a senha.')
    // A conta demo é compartilhada: a senha dela não pode ser trocada por aqui.
    if (address.toLowerCase() === demo.email) return setError('A conta de demonstração não permite trocar a senha.')
    run(async () => {
      await resetPassword(address)
      // Mensagem neutra: não revela se o e-mail tem conta.
      setNotice('Se existir uma conta com esse e-mail, você receberá um link para criar uma nova senha. Confira também o spam.')
      setLoading(false)
    })
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!email.trim() || !password || (signingUp && !name.trim())) return setError('Preencha todos os campos.')
    run(() => (signingUp ? register(name.trim(), email.trim(), password) : login(email.trim(), password)))
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 2, bgcolor: '#F4F6F8' }}>
      <Paper variant="outlined" sx={{ width: '100%', maxWidth: 400, p: 4, borderRadius: 2 }}>
        <Stack component="form" noValidate onSubmit={onSubmit} spacing={2.5}>
          <Box component="img" src="/logo.svg" alt="TeamFlow" sx={{ height: 36, alignSelf: 'center' }} />
          <Typography component="h1" sx={{ fontSize: 22, fontWeight: 700, textAlign: 'center' }}>
            {signingUp ? 'Criar conta' : 'Entrar'}
          </Typography>
          {signingUp && (
            <>
              <Alert severity="info">Projeto de demonstração: não use uma senha que você usa em outros lugares.</Alert>
              <TextField label="Nome" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
            </>
          )}
          <TextField label="E-mail" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField label="Senha" type="password" autoComplete={signingUp ? 'new-password' : 'current-password'} required value={password} onChange={(e) => setPassword(e.target.value)} />
          {!signingUp && (
            <Button size="small" color="inherit" disabled={loading} onClick={onForgotPassword} sx={{ alignSelf: 'flex-end', minHeight: 0 }}>
              Esqueci minha senha
            </Button>
          )}
          {error && <Alert severity="error">{error}</Alert>}
          {notice && <Alert severity="success">{notice}</Alert>}
          <Button type="submit" variant="contained" loading={loading}>{signingUp ? 'Criar conta' : 'Entrar'}</Button>
          <Button color="inherit" disabled={loading} onClick={() => { setSigningUp(!signingUp); setError(notConfigured); setNotice('') }}>
            {signingUp ? 'Já tenho conta' : 'Criar uma conta'}
          </Button>
          <Divider>ou</Divider>
          <Button variant="outlined" disabled={loading} onClick={() => run(() => login(demo.email, demo.password))}>
            Entrar como demonstração
          </Button>
        </Stack>
      </Paper>
    </Box>
  )
}
