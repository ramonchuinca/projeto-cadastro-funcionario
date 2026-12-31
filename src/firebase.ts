import { initializeApp } from 'firebase/app'
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updateProfile, type User } from 'firebase/auth'
import {
  collection, deleteDoc, doc, getDoc, getFirestore, onSnapshot, orderBy, query, serverTimestamp, setDoc, updateDoc,
} from 'firebase/firestore'
import type { Employee } from './schema'

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = config.projectId ? initializeApp(config) : null
const db = app ? getFirestore(app) : null
const auth = app ? getAuth(app) : null

export function watchUser(onChange: (user: User | null) => void) {
  if (auth) return onAuthStateChanged(auth, onChange)
  onChange(null)
  return () => {}
}

export async function login(email: string, password: string) {
  if (!auth) throw new Error(notConfigured)
  await signInWithEmailAndPassword(auth, email, password)
}

export function currentUserName() {
  return auth?.currentUser?.displayName || auth?.currentUser?.email || ''
}

export async function register(name: string, email: string, password: string) {
  if (!auth) throw new Error(notConfigured)
  const { user } = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(user, { displayName: name })
}

// Cada conta tem a própria lista; as regras do Firestore garantem o isolamento.
function employeesRef() {
  const uid = auth?.currentUser?.uid
  if (!db || !uid) throw new Error(notConfigured || 'Sessão encerrada.')
  return collection(db, 'users', uid, 'employees')
}

export async function resetPassword(email: string) {
  if (!auth) throw new Error(notConfigured)
  auth.languageCode = 'pt-BR'
  await sendPasswordResetEmail(auth, email)
}

export async function logout() {
  if (auth) await signOut(auth)
}

export const notConfigured = db ? '' : 'Firebase não configurado. Veja o README.'

export type EmployeeRow = Employee & { id: string }

export function watchEmployees(onData: (rows: EmployeeRow[]) => void, onError: () => void) {
  if (!db) return () => {}
  return onSnapshot(
    query(employeesRef(), orderBy('createdAt')),
    { includeMetadataChanges: true },
    (snapshot) => {
      // Cache vazio não significa lista vazia: espera a resposta do servidor.
      if (snapshot.empty && snapshot.metadata.fromCache) return
      onData(snapshot.docs.map((d) => ({ ...(d.data() as Employee), id: d.id })))
    },
    onError,
  )
}

// Sem rede, a escrita fica pendente para sempre; o limite devolve o controle à tela.
function withTimeout(write: Promise<void>) {
  return Promise.race([write, new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), 10_000))])
}

function employeeDoc(id: string) {
  return doc(employeesRef(), id)
}

export async function getEmployee(id: string) {
  const snapshot = await getDoc(employeeDoc(id))
  return snapshot.exists() ? (snapshot.data() as Employee) : null
}

export async function createEmployee(id: string, employee: Employee) {
  await withTimeout(setDoc(employeeDoc(id), { ...employee, createdAt: serverTimestamp() }))
}

export async function updateEmployee(id: string, employee: Employee) {
  await withTimeout(updateDoc(employeeDoc(id), employee))
}

export async function deleteEmployee(id: string) {
  await withTimeout(deleteDoc(employeeDoc(id)))
}
