import { Link } from 'react-router'

const columns = [
  {
    title: 'Explore',
    links: [
      { to: '/#journey', label: 'The journey' },
      { to: '/#station', label: 'The station' },
      { to: '/#missions', label: 'Missions' },
      { to: '/#faq', label: 'Questions' },
    ],
  },
  {
    title: 'Reserve',
    links: [
      { to: '/reserve', label: 'Reserve a seat' },
      { to: '/reserve?tier=resident', label: 'Resident mission' },
      { to: '/reserve?tier=sovereign', label: 'Sovereign mission' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ink/10">
      <div className="mx-auto grid w-full max-w-[1600px] gap-16 px-6 pt-24 pb-12 md:px-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <p className="text-xs tracking-[0.32em] uppercase">
            Veyra <span className="text-muted">Orbital</span>
          </p>
          <p className="mt-6 max-w-sm leading-relaxed text-muted">
            Private stays on a station in low Earth orbit. First flights 2031.
          </p>
          <Link
            to="/reserve"
            className="mt-8 inline-block rounded-full border border-ink/25 px-8 py-4 text-sm tracking-[0.08em] transition-colors duration-500 hover:border-sunrise hover:text-sunrise"
          >
            Reserve a seat
          </Link>
        </div>

        <nav aria-label="Footer" className="grid gap-12 sm:grid-cols-2">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-xs tracking-[0.3em] text-muted uppercase">{column.title}</h2>
              <ul className="mt-6 space-y-4">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="transition-colors duration-500 hover:text-sunrise"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <p
        aria-hidden
        className="pointer-events-none px-6 text-center font-display text-[clamp(3.5rem,17vw,16rem)] leading-[0.8] tracking-[-0.03em] whitespace-nowrap text-ink/[0.06] select-none before:content-['Veyra_Orbital']"
      />

      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-2 px-6 py-8 text-xs text-muted md:flex-row md:justify-between md:px-12">
        <p>Veyra Orbital is a fictional company, created for a design exercise.</p>
        <p>All missions, prices and dates are illustrative.</p>
      </div>
    </footer>
  )
}
