import { useEffect, useRef } from 'react'
import { useAutoAnimate } from '@formkit/auto-animate/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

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

export default function PropertyInfo({ property }) {
  const sectionRef = useRef(null)
  const [featuresRef] = useAutoAnimate()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.from('.info-reveal', {
        opacity: 0,
        y: 32,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
        },
      })
    }, section)

    return () => ctx.revert()
  }, [property?.id])

  if (!property) {
    return (
      <section id="detalles" className="bg-mist px-5 py-24 text-center md:px-8">
        <p className="text-soft">Sin datos de propiedad todavía.</p>
      </section>
    )
  }

  const areaLabel =
    property.area_sqm != null
      ? `${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 2 }).format(property.area_sqm)} m²`
      : '—'

  const stats = [
    { label: 'Área', value: areaLabel },
    { label: 'Habitaciones', value: property.bedrooms ?? '—' },
    { label: 'Baños', value: property.bathrooms ?? '—' },
    { label: 'Parqueaderos', value: '2' },
  ]

  return (
    <>
      <section id="detalles" ref={sectionRef} className="bg-mist px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="info-reveal section-label">La propiedad</p>
            <h2 className="info-reveal mt-3 font-display text-3xl font-bold text-ink md:text-5xl">
              {property.name}
            </h2>
            <p className="info-reveal mt-6 text-lg leading-relaxed text-soft">
              {property.description || 'Información de Apartamento Lombardía.'}
            </p>
            {property.address && (
              <p className="info-reveal mt-4 text-sm text-ink/70">{property.address}</p>
            )}
          </div>

          <div>
            <p className="info-reveal flex flex-wrap items-baseline gap-x-2 font-display text-4xl font-bold text-ink md:text-5xl">
              <span>{formatPrice(property.price, property.currency)}</span>
              {property.price != null && property.price_negotiable ? (
                <span className="text-xl font-medium text-ink/65 md:text-2xl">negociables</span>
              ) : null}
            </p>

            <dl className="info-reveal mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-cloud p-4 text-center">
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-soft">
                    {stat.label}
                  </dt>
                  <dd className="mt-2 font-display text-lg font-semibold text-ink sm:text-xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            {Array.isArray(property.features) && property.features.length > 0 && (
              <div className="info-reveal mt-10">
                <p className="section-label">Características</p>
                <ul ref={featuresRef} className="mt-4 flex flex-wrap gap-2">
                  {property.features.map((feature) => (
                    <li
                      key={feature}
                      className="rounded-full bg-cloud px-3 py-1.5 text-sm text-ink"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="contacto" className="bg-ink px-5 py-20 text-cloud md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cloud/60">Contacto</p>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              ¿Listo para conocerlo?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {property.contact_phone && (
              <a
                href={`tel:${property.contact_phone}`}
                className="rounded-full bg-cloud px-6 py-3 text-sm font-semibold text-ink transition hover:bg-mist"
              >
                {property.contact_phone}
              </a>
            )}
            {property.contact_email && (
              <a
                href={`mailto:${property.contact_email}`}
                className="rounded-full border border-cloud/40 px-6 py-3 text-sm font-semibold text-cloud transition hover:bg-cloud/10"
              >
                {property.contact_email}
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
