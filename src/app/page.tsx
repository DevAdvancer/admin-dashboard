import dbConnect from '../lib/mongodb'
import FormSubmission from '../lib/models/FormSubmission'
import { logout } from './actions'
import AutoRefresh from './AutoRefresh'

export const revalidate = 0;

export default async function Dashboard() {
  await dbConnect()
  const rawSubmissions = await FormSubmission.find().sort({ createdAt: -1 }).lean()

  const submissions = rawSubmissions.map(sub => ({
    _id: sub._id.toString(),
    company: sub.company,
    name: sub.name,
    email: sub.email,
    message: sub.message,
    createdAt: sub.createdAt.toISOString()
  }))

  const companies = Array.from(new Set(submissions.map(sub => sub.company)))
  const totalCount = submissions.length

  return (
    <div className="min-h-screen bg-[#0c0c0e] flex flex-col">
      <AutoRefresh />
      <header className="sticky top-0 z-10 border-b border-white/[0.06] bg-[#0c0c0e]/85 backdrop-blur-xl animate-slide-down">
        <div className="w-full px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#1a1a1e] border border-white/[0.06] flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-[#a78bfa]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
              </svg>
            </div>
            <span className="text-sm font-medium text-[#ececef]">Dashboard</span>
            <span className="text-[10px] text-[#3a3b47] font-mono">/ submissions</span>
          </div>
          <form action={logout}>
            <button
              type="submit"
              className="text-xs text-[#5c5d6e] hover:text-[#9394a1] px-3 py-1.5 rounded-lg hover:bg-[#1a1a1e] transition-all duration-200"
            >
              Sign out
            </button>
          </form>
        </div>
      </header>

      <main className="w-full px-8 py-8 flex-1">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-10 animate-fade-in">
          <div className="bg-[#141416] border border-white/[0.06] rounded-xl p-5 hover:border-white/[0.1] transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
            <p className="text-[10px] text-[#5c5d6e] uppercase tracking-[0.14em] mb-2">Submissions</p>
            <p className="text-3xl font-light text-[#ececef] tabular-nums tracking-tight">{totalCount}</p>
          </div>
          <div className="bg-[#141416] border border-white/[0.06] rounded-xl p-5 hover:border-white/[0.1] transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.3)] delay-1">
            <p className="text-[10px] text-[#5c5d6e] uppercase tracking-[0.14em] mb-2">Companies</p>
            <p className="text-3xl font-light text-[#ececef] tabular-nums tracking-tight">{companies.length}</p>
          </div>
          <div className="bg-[#141416] border border-white/[0.06] rounded-xl p-5 hover:border-white/[0.1] transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.3)] delay-2">
            <p className="text-[10px] text-[#5c5d6e] uppercase tracking-[0.14em] mb-2">Latest</p>
            <p className="text-sm font-normal text-[#9394a1] truncate mt-2">
              {submissions.length > 0
                ? new Date(submissions[0].createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
                : '—'}
            </p>
          </div>
        </div>

        {/* Submissions */}
        {companies.length === 0 ? (
          <div className="text-center py-32 animate-fade-in-up">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#141416] border border-white/[0.06] mb-5">
              <svg className="w-6 h-6 text-[#3a3b47]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 012.012 1.244l.256.512a2.25 2.25 0 002.013 1.244h3.218a2.25 2.25 0 002.013-1.244l.256-.512a2.25 2.25 0 012.013-1.244h3.859M12 3v8.25m0 0l-3-3m3 3l3-3" />
              </svg>
            </div>
            <p className="text-sm text-[#5c5d6e]">No submissions yet</p>
          </div>
        ) : (
          <div className="space-y-10">
            {companies.map((company, companyIndex) => {
              const companySubs = submissions.filter(sub => sub.company === company)
              return (
                <section key={company} className="animate-fade-in-up" style={{ animationDelay: `${companyIndex * 0.08}s` }}>
                  {/* Company header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#a78bfa]" />
                    <h2 className="text-xs font-semibold text-[#ececef] uppercase tracking-[0.1em]">{company}</h2>
                    <div className="flex-1 h-px bg-white/[0.04]" />
                    <span className="text-[10px] text-[#5c5d6e] font-mono tabular-nums">
                      {companySubs.length} {companySubs.length === 1 ? 'entry' : 'entries'}
                    </span>
                  </div>

                  {/* Table */}
                  <div className="bg-[#141416] border border-white/[0.06] rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-white/[0.06] bg-[#111113]">
                            <th className="px-6 py-3 text-[10px] font-medium text-[#5c5d6e] uppercase tracking-[0.14em] w-[160px]">Date</th>
                            <th className="px-6 py-3 text-[10px] font-medium text-[#5c5d6e] uppercase tracking-[0.14em] w-[180px]">Name</th>
                            <th className="px-6 py-3 text-[10px] font-medium text-[#5c5d6e] uppercase tracking-[0.14em] w-[240px]">Email</th>
                            <th className="px-6 py-3 text-[10px] font-medium text-[#5c5d6e] uppercase tracking-[0.14em]">Message</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.04]">
                          {companySubs.map((sub) => (
                            <tr key={sub._id} className="group hover:bg-[#1a1a1e] transition-colors duration-200">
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
                                  className="text-[#a78bfa]/80 hover:text-[#a78bfa] transition-colors duration-200 underline decoration-[#a78bfa]/15 underline-offset-2 hover:decoration-[#a78bfa]/35"
                                >
                                  {sub.email}
                                </a>
                              </td>
                              <td className="px-6 py-4 text-sm text-[#9394a1] group-hover:text-[#ececef] transition-colors duration-200">
                                <p className="line-clamp-2 leading-relaxed">{sub.message}</p>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>
              )
            })}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full px-8 py-6 border-t border-white/[0.04]">
        <p className="text-[10px] text-[#3a3b47] tracking-[0.2em] uppercase text-center">
          Vizva Consultancy
        </p>
      </footer>
    </div>
  )
}
