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
  const [expanded, setExpanded] = useState(false)

  return (
    <tr key={sub._id} className="group hover:bg-[#1a1a1e] transition-colors duration-200">
      <td className="px-6 py-4 whitespace-nowrap text-xs text-[#5c5d6e] tabular-nums align-top">
        {new Date(sub.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        <span className="ml-1.5 text-[#3a3b47] group-hover:text-[#5c5d6e] transition-colors duration-200">
          {new Date(sub.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-[#ececef] font-medium align-top">
        {sub.name}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm align-top">
        <a
          href={`mailto:${sub.email}`}
          className="text-[#a78bfa]/80 hover:text-[#a78bfa] transition-colors duration-200 underline decoration-[#a78bfa]/15 underline-offset-2 hover:decoration-[#a78bfa]/35"
        >
          {sub.email}
        </a>
      </td>
      <td className="px-6 py-4 text-sm text-[#9394a1] group-hover:text-[#ececef] transition-colors duration-200">
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="text-left w-full cursor-pointer focus:outline-none"
        >
          <p className={`leading-relaxed whitespace-pre-line ${expanded ? '' : 'line-clamp-2'}`}>
            {sub.message}
          </p>
          {!expanded && sub.message.length > 120 && (
            <span className="text-[10px] text-[#a78bfa]/60 mt-1 inline-block hover:text-[#a78bfa] transition-colors duration-200">
              Click to expand
            </span>
          )}
          {expanded && (
            <span className="text-[10px] text-[#a78bfa]/60 mt-1 inline-block hover:text-[#a78bfa] transition-colors duration-200">
              Click to collapse
            </span>
          )}
        </button>
      </td>
    </tr>
  )
}
