import assert from 'node:assert/strict'
import { test } from 'node:test'
import { employeeSchema } from '../src/schema.ts'

const valid = { name: 'João da Silva', email: 'joao@flugo.com', active: false, department: 'TI' }

test('aceita um cadastro completo e remove espaços', () => {
  assert.deepEqual(employeeSchema.parse({ ...valid, name: ' João da Silva ', email: ' joao@flugo.com ' }), valid)
})

test('rejeita cada campo vazio ou inválido', () => {
  const invalid = { name: '   ', email: 'joao@', active: undefined, department: '' }
  for (const [field, value] of Object.entries(invalid)) {
    assert.equal(employeeSchema.safeParse({ ...valid, [field]: value }).success, false, field)
  }
})
