import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import SearchIcon from '@mui/icons-material/Search'
import {
  Alert, Avatar, Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogContentText,
  DialogTitle, IconButton, InputAdornment, Paper, Snackbar, Stack, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TableSortLabel, TextField, Tooltip, Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { deleteEmployee, notConfigured, watchEmployees, type EmployeeRow } from '../firebase'

const columns = [
  { key: 'name', label: 'Nome' },
  { key: 'email', label: 'Email' },
  { key: 'department', label: 'Departamento' },
  { key: 'active', label: 'Status' },
] as const

type Sort = { key: (typeof columns)[number]['key']; dir: 'asc' | 'desc' }

const avatarColors = ['#8E33FF', '#FF5630', '#FFAB00', '#00B8D9']

export function EmployeeList() {
  const [rows, setRows] = useState<EmployeeRow[] | null>(null)
  const [error, setError] = useState(notConfigured)
  const [sort, setSort] = useState<Sort | null>(null)
  const [search, setSearch] = useState('')
  const [toDelete, setToDelete] = useState<EmployeeRow | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState(false)
  const { state } = useLocation()
  const navigate = useNavigate()

  useEffect(() => watchEmployees(setRows, () => setError('Não foi possível carregar os colaboradores.')), [])

  async function confirmDelete() {
    if (!toDelete) return
    setDeleting(true)
    setDeleteError(false)
    try {
      await deleteEmployee(toDelete.id)
      setToDelete(null)
      navigate('.', { replace: true, state: { message: 'Colaborador excluído com sucesso!' } })
    } catch (e) {
      console.error(e)
      setDeleteError(true)
    } finally {
      setDeleting(false)
    }
  }

  const term = search.trim().toLocaleLowerCase('pt-BR')
  const sorted = (rows ?? []).filter((e) => [e.name, e.email, e.department].join(' ').toLocaleLowerCase('pt-BR').includes(term))
  const active = rows?.filter((e) => e.active).length
  const stats = [
    { label: 'Total', value: rows?.length, color: 'primary.main' },
    { label: 'Ativos', value: active, color: '#118D57' },
    { label: 'Inativos', value: rows && rows.length - (active ?? 0), color: '#B71D18' },
  ]
  if (sort) {
    sorted.sort((a, b) => String(a[sort.key]).localeCompare(String(b[sort.key]), 'pt-BR') * (sort.dir === 'asc' ? 1 : -1))
    // "Ativo" vem antes de "Inativo", ao contrário de "false" e "true".
    if (sort.key === 'active') sorted.reverse()
  }

  return (
    <>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 4 }}>
        <Typography component="h1" sx={{ fontSize: 24, fontWeight: 700 }}>Colaboradores</Typography>
        <Button variant="contained" component={Link} to="/colaboradores/novo">Novo Colaborador</Button>
      </Stack>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, mb: 3 }}>
        {stats.map(({ label, value, color }) => (
          <Paper key={label} variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
            <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>{label}</Typography>
            <Typography sx={{ fontSize: 28, fontWeight: 700, color }}>{value ?? '–'}</Typography>
          </Paper>
        ))}
      </Box>

      <TextField
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Buscar por nome, email ou departamento"
        size="small"
        fullWidth
        sx={{ maxWidth: 420, mb: 2 }}
        slotProps={{
          htmlInput: { 'aria-label': 'Buscar colaborador' },
          input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> },
        }}
      />

      {error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 2, boxShadow: '0 12px 24px -4px rgba(145,158,171,0.12), 0 0 2px rgba(145,158,171,0.2)' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#F4F6F8' }}>
              <TableRow>
                {columns.map(({ key, label }) => (
                  <TableCell key={key} align={key === 'active' ? 'right' : 'left'} sx={{ fontWeight: 600, color: 'text.secondary', borderBottom: 0 }}>
                    <TableSortLabel
                      active={sort?.key === key}
                      direction={sort?.key === key ? sort.dir : 'desc'}
                      onClick={() => setSort({ key, dir: sort?.key === key && sort.dir === 'asc' ? 'desc' : 'asc' })}
                      sx={{ '& .MuiTableSortLabel-icon': { opacity: 1 } }}
                    >
                      {label}
                    </TableSortLabel>
                  </TableCell>
                ))}
                <TableCell align="right" sx={{ fontWeight: 600, color: 'text.secondary', borderBottom: 0 }}>Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {!sorted.length && (
                <TableRow>
                  <TableCell colSpan={columns.length + 1} align="center" sx={{ py: 5, color: 'text.secondary' }}>
                    {!rows ? <CircularProgress aria-label="Carregando" /> : rows.length ? 'Nenhum resultado para a busca.' : 'Nenhum colaborador cadastrado.'}
                  </TableCell>
                </TableRow>
              )}
              {sorted.map((e) => (
                <TableRow key={e.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ bgcolor: avatarColors[e.name.charCodeAt(0) % avatarColors.length] }}>{e.name[0]?.toUpperCase()}</Avatar>
                      {e.name}
                    </Box>
                  </TableCell>
                  <TableCell>{e.email}</TableCell>
                  <TableCell>{e.department}</TableCell>
                  <TableCell align="right">
                    <Chip
                      size="small"
                      label={e.active ? 'Ativo' : 'Inativo'}
                      sx={{ borderRadius: 1.5, fontWeight: 700, bgcolor: e.active ? '#D9F5E3' : '#FFE4DE', color: e.active ? '#118D57' : '#B71D18' }}
                    />
                  </TableCell>
                  <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                    <Tooltip title="Editar">
                      <IconButton component={Link} to={`/colaboradores/${e.id}/editar`} aria-label={`Editar ${e.name}`}>
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Excluir">
                      <IconButton color="error" onClick={() => { setDeleteError(false); setToDelete(e) }} aria-label={`Excluir ${e.name}`}>
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={Boolean(toDelete)} onClose={() => !deleting && setToDelete(null)} maxWidth="xs" fullWidth>
        <DialogTitle>Excluir colaborador?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            <strong>{toDelete?.name}</strong> será removido. Essa ação não pode ser desfeita.
          </DialogContentText>
          {deleteError && <Alert severity="error" sx={{ mt: 2 }}>Não foi possível excluir. Tente novamente.</Alert>}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button color="inherit" disabled={deleting} onClick={() => setToDelete(null)}>Cancelar</Button>
          <Button color="error" variant="contained" loading={deleting} onClick={confirmDelete}>Excluir</Button>
        </DialogActions>
      </Dialog>

      <Snackbar anchorOrigin={{ vertical: 'top', horizontal: 'center' }} open={Boolean(state?.message)} autoHideDuration={4000} onClose={(_, reason) => reason !== 'clickaway' && navigate('.', { replace: true })}>
        <Alert severity="success" variant="filled">{state?.message}</Alert>
      </Snackbar>
    </>
  )
}
