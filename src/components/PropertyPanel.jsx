function formatPrice(price, currency = 'COP') {
  if (price == null) return 'Consultar'
  try {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(price)
  } catch {
    return `${price} ${currency}`
  }
}

export default function PropertyPanel({ property, isOpen, onClose }) {
  if (!property) return null

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/50 transition-opacity md:bg-black/40 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 right-0 z-40 flex w-full max-w-full flex-col bg-secondary shadow-2xl transition-transform duration-300 ease-out md:w-[380px] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Información de la propiedad"
        tabIndex={-1}
      >
        <div className="flex items-center justify-between border-b border-surface px-5 py-4">
          <h2 className="text-lg font-semibold text-text">Detalles</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1 text-muted transition hover:bg-surface hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Cerrar panel de información"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <h3 className="text-xl font-semibold text-text">{property.name}</h3>
          {property.address && (
            <p className="mt-1 text-sm text-muted">{property.address}</p>
          )}

          <p className="mt-4 flex flex-wrap items-baseline gap-x-2 text-2xl font-bold text-accent">
            <span>{formatPrice(property.price, property.currency)}</span>
            {property.price != null && property.price_negotiable ? (
              <span className="text-base font-medium">negociables</span>
            ) : null}
          </p>

          <dl className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-md bg-surface/60 p-3 text-center">
              <dt className="text-xs text-muted">Área</dt>
              <dd className="mt-1 text-sm font-medium text-text">
                {property.area_sqm != null ? `${property.area_sqm} m²` : '—'}
              </dd>
            </div>
            <div className="rounded-md bg-surface/60 p-3 text-center">
              <dt className="text-xs text-muted">Hab.</dt>
              <dd className="mt-1 text-sm font-medium text-text">
                {property.bedrooms ?? '—'}
              </dd>
            </div>
            <div className="rounded-md bg-surface/60 p-3 text-center">
              <dt className="text-xs text-muted">Baños</dt>
              <dd className="mt-1 text-sm font-medium text-text">
                {property.bathrooms ?? '—'}
              </dd>
            </div>
          </dl>

          {property.description && (
            <p className="mt-6 text-sm leading-relaxed text-muted">
              {property.description}
            </p>
          )}

          {Array.isArray(property.features) && property.features.length > 0 && (
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-text">Características</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {property.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-md bg-surface px-2.5 py-1 text-xs text-text"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 space-y-3 border-t border-surface pt-6">
            <h4 className="text-sm font-semibold text-text">Contacto</h4>
            {property.contact_phone && (
              <a
                href={`tel:${property.contact_phone}`}
                className="block text-sm text-accent transition hover:underline"
              >
                {property.contact_phone}
              </a>
            )}
            {property.contact_email && (
              <a
                href={`mailto:${property.contact_email}`}
                className="block text-sm text-accent transition hover:underline"
              >
                {property.contact_email}
              </a>
            )}
          </div>
        </div>
      </aside>
    </>
  )
}
