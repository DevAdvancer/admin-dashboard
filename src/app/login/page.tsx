'use client'

import { useState } from 'react'
import { login } from '../actions'

export default function LoginPage() {
  const [error, setError] = useState('')

  async function handleSubmit(formData: FormData) {
    const res = await login(formData)
    if (res?.error) {
      setError(res.error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0c0c0e] px-4 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#a78bfa]/[0.025] rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-sm relative z-10 animate-fade-in-up">
        {/* Card */}
        <div className="bg-[#141416] border border-white/[0.06] rounded-2xl p-8 shadow-[0_1px_3px_rgba(0,0,0,0.4)]">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#1a1a1e] border border-white/[0.06] mb-5 animate-pulse-glow">
              <svg className="w-6 h-6 text-[#a78bfa]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
              </svg>
            </div>
            <h1 className="text-xl font-semibold tracking-tight text-[#ececef]">
              Admin Dashboard
            </h1>
            <p className="text-sm text-[#5c5d6e] mt-1.5">
              Enter your password to continue
            </p>
          </div>

          {/* Form */}
          <form className="space-y-4" action={handleSubmit}>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoFocus
              className="w-full px-4 py-3 text-sm bg-[#1a1a1e] border border-white/[0.06] rounded-xl text-[#ececef] placeholder-[#3a3b47] focus:outline-none focus:border-[#a78bfa]/40 focus:ring-1 focus:ring-[#a78bfa]/15 transition-all duration-200"
              placeholder="Password"
            />

            {error && (
              <p className="text-sm text-red-400/90 text-center animate-fade-in">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 text-sm font-medium bg-[#ececef] text-[#0c0c0e] rounded-xl hover:bg-white active:scale-[0.98] transition-all duration-200"
            >
              Sign in
            </button>
          </form>
        </div>

        <p className="text-center text-[10px] text-[#3a3b47] tracking-[0.2em] uppercase mt-6">
          Vizva Consultancy
        </p>
      </div>
    </div>
  )
}
