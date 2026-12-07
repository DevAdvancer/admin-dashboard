'use server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createAdminSession, sessionSeconds } from '../lib/admin-session'

export async function login(formData: FormData) {
  const password = formData.get('password')
  const adminPassword = process.env.ADMIN_PASSWORD
  if (adminPassword && password === adminPassword) {
    const cookieStore = await cookies();
    cookieStore.set('adminToken', await createAdminSession(adminPassword), {
      maxAge: sessionSeconds,
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/'
    })
    redirect('/')
  } else {
    return { error: 'Invalid password' }
  }
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('adminToken')
  redirect('/login')
}
