'use client'

import { useState } from 'react'

interface Submission {
  _id: string
  company: string
  name: string
  email: string
  message: string
  createdAt: string
}

export default function MessageRow({ sub }: { sub: Submission }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <tr
        onClick={() => setOpen(true)}
        className="group hover:bg-[#1a1a1e] transition-colors duration-200 cursor-pointer"
      >
        <td className="px-6 py-4 whitespace-nowrap text-xs text-[#5c5d6e] tabular-nums">
          {new Date(sub.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          <span className="ml-1.5 text-[#3a3b47] group-hover:text-[#5c5d6e] transition-colors duration-200">
            {new Date(sub.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
          </span>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-[#ececef] font-medium">
          {sub.name}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm">
          <a
            href={`mailto:${sub.email}`}
            onClick={(e) => e.stopPropagation()}
            className="text-[#a78bfa]/80 hover:text-[#a78bfa] transition-colors duration-200 underline decoration-[#a78bfa]/15 underline-offset-2 hover:decoration-[#a78bfa]/35"
          >
            {sub.email}
          </a>
        </td>
        <td className="px-6 py-4 text-sm text-[#9394a1] group-hover:text-[#ececef] transition-colors duration-200">
          <p className="line-clamp-2 leading-relaxed">{sub.message}</p>
        </td>
      </tr>

      {/* Modal */}
      {open && (
        <tr>
          <td colSpan={4} className="p-0">
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            >
              <div
                className="bg-[#141416] border border-white/[0.08] rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden animate-fade-in"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
                  <div>
                    <h3 className="text-sm font-semibold text-[#ececef]">{sub.name}</h3>
                    <p className="text-xs text-[#5c5d6e] mt-0.5">
                      {new Date(sub.createdAt).toLocaleDateString('en-US', {
                        month: 'short', day: 'numeric', year: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <button
                    onClick={() => setOpen(false)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/[0.06] text-[#5c5d6e] hover:text-[#ececef] transition-all duration-200"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Details */}
                <div className="px-6 py-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[#5c5d6e] uppercase tracking-[0.14em] w-14">Email</span>
                    <a
                      href={`mailto:${sub.email}`}
                      className="text-sm text-[#a78bfa] hover:text-[#a78bfa]/80 underline decoration-[#a78bfa]/20 underline-offset-2"
                    >
                      {sub.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[#5c5d6e] uppercase tracking-[0.14em] w-14">From</span>
                    <span className="text-sm text-[#ececef]">{sub.company}</span>
                  </div>
                </div>

                {/* Message */}
                <div className="px-6 py-4 border-t border-white/[0.06]">
                  <p className="text-[10px] text-[#5c5d6e] uppercase tracking-[0.14em] mb-2">Message</p>
                  <p className="text-sm text-[#ececef] leading-relaxed whitespace-pre-wrap max-h-64 overflow-y-auto">
                    {sub.message.split(/(https?:\/\/[^\s]+)/g).map((part, index) =>
                      index % 2 === 0 ? part : (
                        <a key={index} href={part} target="_blank" rel="noopener noreferrer"
                           className="text-[#a78bfa] underline decoration-[#a78bfa]/20 hover:text-[#ececef]">
                          {part}
                        </a>
                      )
                    )}
                  </p>
                </div>

                {/* Footer */}
                <div className="px-6 py-3 border-t border-white/[0.06] flex justify-end gap-2">
                  <a
                    href={`mailto:${sub.email}`}
                    className="text-xs px-4 py-2 rounded-lg bg-[#a78bfa] text-white hover:bg-[#8b6fe0] transition-colors duration-200 font-medium"
                  >
                    Reply
                  </a>
                  <button
                    onClick={() => setOpen(false)}
                    className="text-xs px-4 py-2 rounded-lg bg-white/[0.06] text-[#9394a1] hover:bg-white/[0.1] hover:text-[#ececef] transition-colors duration-200"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  )
}
