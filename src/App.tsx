import { CircularProgress, Box } from '@mui/material'
import type { User } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { watchUser } from './firebase'
import { Layout } from './Layout'
import { Login } from './pages/Login'
import { EmployeeList } from './pages/EmployeeList'
import { EditEmployee, NewEmployee } from './pages/EmployeeForm'

export default function App() {
  // undefined: o Firebase ainda está verificando a sessão.
  const [user, setUser] = useState<User | null>()
  useEffect(() => watchUser(setUser), [])

  if (user === undefined) {
    return <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}><CircularProgress aria-label="Carregando" /></Box>
  }
  if (!user) return <Login />

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="colaboradores" element={<EmployeeList />} />
          <Route path="colaboradores/novo" element={<NewEmployee />} />
          <Route path="colaboradores/:id/editar" element={<EditEmployee />} />
          <Route path="*" element={<Navigate to="/colaboradores" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
