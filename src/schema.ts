import { z } from 'zod'

export const departments = ['Design', 'TI', 'Marketing', 'Produto'] as const

// Os mesmos limites estão em firestore.rules.
export const employeeSchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome').max(100, 'Máximo de 100 caracteres'),
  email: z
    .string()
    .trim()
    .min(1, 'Informe o e-mail')
    .pipe(z.email('E-mail inválido').max(200, 'Máximo de 200 caracteres')),
  active: z.boolean(),
  department: z.enum(departments, 'Selecione um departamento'),
})

export type Employee = z.infer<typeof employeeSchema>
