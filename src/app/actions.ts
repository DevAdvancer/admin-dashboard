'use server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
  const password = formData.get('password')
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'
  if (password === adminPassword) { // Validates against environment variable
    const cookieStore = await cookies();
    cookieStore.set('adminToken', 'supersecretadmin', { 
      maxAge: 60 * 60 * 24 * 365, // 1 year (logged in for all the time)
      httpOnly: true,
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
