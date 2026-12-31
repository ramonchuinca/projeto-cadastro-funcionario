import { zodResolver } from '@hookform/resolvers/zod'
import {
  Alert, Box, Breadcrumbs, Button, CircularProgress, FormControlLabel, LinearProgress, Link as MuiLink, MenuItem,
  Stack, Step, StepLabel, Stepper, Switch, TextField, Typography,
} from '@mui/material'
import { useEffect, useState, type FormEvent } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { createEmployee, getEmployee, updateEmployee } from '../firebase'
import { departments, employeeSchema, type Employee } from '../schema'

const steps = [
  { label: 'Infos Básicas', title: 'Informações Básicas' },
  { label: 'Infos Profissionais', title: 'Informações Profissionais' },
]

const emptyEmployee: Employee = { name: '', email: '', active: true, department: '' as Employee['department'] }

export function NewEmployee() {
  // Id fixo por formulário: repetir o envio não duplica o cadastro.
  const [id] = useState(() => crypto.randomUUID())
  return <EmployeeForm id={id} initial={emptyEmployee} />
}

export function EditEmployee() {
  const { id = '' } = useParams()
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getEmployee(id).then(
      (found) => (found ? setEmployee(found) : setError('Colaborador não encontrado.')),
      () => setError('Não foi possível carregar o colaborador.'),
    )
  }, [id])

  if (error) {
    return <Alert severity="error" action={<Button color="inherit" component={Link} to="/colaboradores">Voltar</Button>}>{error}</Alert>
  }
  if (!employee) return <CircularProgress aria-label="Carregando" />
  return <EmployeeForm id={id} initial={employee} editing />
}

function EmployeeForm({ id, initial, editing = false }: { id: string; initial: Employee; editing?: boolean }) {
  const [step, setStep] = useState(0)
  const [saveError, setSaveError] = useState(false)
  const navigate = useNavigate()
  const { control, trigger, handleSubmit, formState: { isSubmitting } } = useForm<Employee>({
    resolver: zodResolver(employeeSchema),
    mode: 'onTouched',
    defaultValues: initial,
  })

  const save = handleSubmit(async (employee) => {
    setSaveError(false)
    try {
      await (editing ? updateEmployee : createEmployee)(id, employee)
      navigate('/colaboradores', { state: { message: editing ? 'Colaborador editado com sucesso!' : 'Colaborador cadastrado com sucesso!' } })
    } catch (error) {
      console.error(error)
      setSaveError(true)
    }
  })

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (step === 1) return save()
    if (await trigger(['name', 'email'], { shouldFocus: true })) setStep(1)
  }

  const progress = step * 50

  return (
    <Box sx={{ maxWidth: 1060 }}>
      <Breadcrumbs separator="•" sx={{ fontSize: 14, mb: 2 }}>
        <MuiLink component={Link} to="/colaboradores" underline="hover" color="text.primary">Colaboradores</MuiLink>
        <Typography color="text.disabled" sx={{ fontSize: 14 }}>{editing ? 'Editar Colaborador' : 'Cadastrar Colaborador'}</Typography>
      </Breadcrumbs>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 4 }}>
        <LinearProgress variant="determinate" value={progress} aria-label="Progresso do cadastro" sx={{ flexGrow: 1, borderRadius: 2 }} />
        <Typography sx={{ fontSize: 12, color: 'text.secondary', width: 28 }}>{progress}%</Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 4 }}>
        <Stepper activeStep={step} orientation="vertical" sx={{ width: 160, flexShrink: 0, alignSelf: 'flex-start', '& .MuiStepConnector-line': { minHeight: step ? 30 : 100 } }}>
          {steps.map(({ label }) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Box component="form" noValidate onSubmit={onSubmit} sx={{ flexGrow: 1 }}>
          <Typography component="h1" sx={{ fontSize: 24, fontWeight: 700, color: 'text.secondary', mb: 3 }}>
            {steps[step].title}
          </Typography>

          <Stack spacing={3} sx={{ minHeight: 332 }}>
            {step === 0 ? (
              <>
                <Controller
                  key="name"
                  name="name"
                  control={control}
                  render={({ field: { ref, ...field }, fieldState: { error } }) => (
                    <TextField {...field} inputRef={ref} label="Nome" placeholder="João da Silva" required autoFocus
                      error={!!error} helperText={error?.message} slotProps={{ inputLabel: { shrink: true } }} />
                  )}
                />
                <Controller
                  key="email"
                  name="email"
                  control={control}
                  render={({ field: { ref, ...field }, fieldState: { error } }) => (
                    <TextField {...field} inputRef={ref} type="email" label="E-mail" placeholder="e.g. john@gmail.com" required
                      error={!!error} helperText={error?.message} slotProps={{ inputLabel: { shrink: true } }} />
                  )}
                />
                <Controller
                  key="active"
                  name="active"
                  control={control}
                  render={({ field }) => (
                    <FormControlLabel label={editing ? 'Colaborador ativo' : 'Ativar ao criar'} control={<Switch checked={field.value} onChange={field.onChange} />} />
                  )}
                />
              </>
            ) : (
              <Controller
                key="department"
                name="department"
                control={control}
                render={({ field: { ref, ...field }, fieldState: { error } }) => (
                  <TextField {...field} inputRef={ref} select required error={!!error} helperText={error?.message}
                    slotProps={{
                      select: {
                        displayEmpty: true,
                        renderValue: (value) => (value as string) || <Box component="span" sx={{ color: 'text.disabled' }}>Selecione um departamento</Box>,
                        SelectDisplayProps: { 'aria-label': 'Departamento' },
                      },
                    }}
                  >
                    {departments.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
                  </TextField>
                )}
              />
            )}
            {saveError && (
              <Alert severity="error">Não foi possível confirmar o salvamento. Confira a lista antes de tentar novamente.</Alert>
            )}
          </Stack>

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button color="inherit" disabled={step === 0 || isSubmitting} onClick={() => setStep(0)}>Voltar</Button>
            <Button type="submit" variant="contained" loading={isSubmitting}>{step === 0 ? 'Próximo' : editing ? 'Salvar' : 'Concluir'}</Button>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
