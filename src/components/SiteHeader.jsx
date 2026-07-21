import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const links = [
  { to: '/recorrido', label: 'Recorrido' },
  { to: '/galeria', label: 'Galería' },
  { to: '/detalles', label: 'Detalles' },
  { to: '/contacto', label: 'Contacto' },
]

export default function SiteHeader({ property }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const phone = property?.contact_phone

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-all duration-300 md:px-6 ${
          solid || open
            ? 'border-stone/80 bg-cloud/95 shadow-nav backdrop-blur-xl'
            : 'border-cloud/50 bg-cloud/70 shadow-nav backdrop-blur-md'
        }`}
      >
        <Link
          to="/"
          className="font-display text-xl font-semibold tracking-wide text-ink md:text-2xl"
          onClick={() => setOpen(false)}
        >
          Lombardía
        </Link>

        <nav
          className="hidden items-center gap-1 rounded-full bg-mist/80 px-2 py-1 lg:flex"
          aria-label="Principal"
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-full px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/75 transition hover:bg-cloud hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {phone ? (
            <a
              href={`tel:${phone}`}
              className="hidden items-center rounded-full bg-ink px-4 py-2.5 text-xs font-semibold tracking-wide text-cloud transition hover:bg-ink/90 sm:inline-flex"
            >
              {phone}
            </a>
          ) : (
            <Link
              to="/contacto"
              className="hidden items-center rounded-full bg-ink px-4 py-2.5 text-xs font-semibold tracking-wide text-cloud transition hover:bg-ink/90 sm:inline-flex"
            >
              Contacto
            </Link>
          )}

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone bg-cloud text-ink lg:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menú</span>
            <span className="flex w-4 flex-col gap-1">
              <span
                className={`h-0.5 w-full bg-ink transition ${open ? 'translate-y-1.5 rotate-45' : ''}`}
              />
              <span className={`h-0.5 w-full bg-ink transition ${open ? 'opacity-0' : ''}`} />
              <span
                className={`h-0.5 w-full bg-ink transition ${open ? '-translate-y-1.5 -rotate-45' : ''}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-stone bg-cloud/98 p-4 shadow-nav backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Móvil">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-xl px-3 py-3 font-sans text-sm font-medium text-ink transition hover:bg-mist"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {phone ? (
              <a
                href={`tel:${phone}`}
                className="mt-2 rounded-xl bg-ink px-3 py-3 text-center text-sm font-semibold text-cloud"
                onClick={() => setOpen(false)}
              >
                {phone}
              </a>
            ) : (
              <Link
                to="/contacto"
                className="mt-2 rounded-xl bg-ink px-3 py-3 text-center text-sm font-semibold text-cloud"
                onClick={() => setOpen(false)}
              >
                Contacto
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
