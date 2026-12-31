import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './Layout'
import { EmployeeList } from './pages/EmployeeList'
import { EditEmployee, NewEmployee } from './pages/EmployeeForm'

export default function App() {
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
