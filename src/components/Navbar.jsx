import { Link } from 'react-router-dom'

export default function Navbar({ property, onInfoClick }) {
  return (
    <header className="absolute inset-x-0 top-0 z-20 bg-primary/40 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/"
            className="shrink-0 text-sm font-semibold tracking-wide text-text transition hover:text-accent"
            aria-label="Volver al inicio — Apartamento Lombardía"
          >
            Apartamento Lombardía
          </Link>
          {property?.address && (
            <span className="truncate text-sm text-muted md:text-base">
              {property.address}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onInfoClick}
          className="shrink-0 rounded-md bg-accent px-3 py-2 text-sm font-medium text-white transition hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          aria-label="Abrir información de la propiedad"
        >
          Info
        </button>
      </div>
    </header>
  )
}
