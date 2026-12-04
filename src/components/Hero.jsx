import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'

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

export default function Hero({ property, heroImage }) {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-fade', {
        opacity: 0,
        y: 28,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.12,
      })
      gsap.from('.hero-visual', {
        opacity: 0,
        x: 48,
        scale: 1.04,
        duration: 1.35,
        ease: 'power3.out',
      })
      gsap.from('.hero-brand', {
        opacity: 0,
        y: 20,
        duration: 1.15,
        ease: 'power3.out',
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  const title = property?.name || 'Apartamento Lombardía'
  const words = title.trim().split(/\s+/)
  const mid = Math.ceil(words.length / 2)
  const line1 = words.slice(0, mid).join(' ')
  const line2 = words.slice(mid).join(' ')

  return (
    <section
      id="inicio"
      ref={rootRef}
      className="relative min-h-[100svh] overflow-hidden bg-mist"
    >
      {/* Ambiente de página: no es un fondo-foto plano */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_0%,_#FFFFFF_0%,_#F5F7F9_42%,_#E7EEF5_100%)]" />
      <div className="pointer-events-none absolute -right-24 top-10 h-[70vh] w-[70vh] rounded-full bg-sky/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-mist to-transparent" />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-7xl items-center gap-10 px-5 pb-14 pt-28 md:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-32">
        {/* Columna de contenido */}
        <div className="lg:col-span-5 xl:col-span-5">
          <p className="hero-fade text-[11px] font-medium uppercase tracking-[0.28em] text-soft">
            Conjunto cerrado · Tercer piso
          </p>

          <h1 className="hero-brand mt-4 font-display font-medium leading-[1.05] text-ink">
            <span className="block text-[clamp(2.5rem,6.5vw,4.75rem)] tracking-[-0.02em]">
              {line1 || 'Apartamento'}
            </span>
            {line2 ? (
              <span className="mt-1 block text-[clamp(2.5rem,6.5vw,4.75rem)] italic tracking-[-0.02em] text-ink/75">
                {line2}
              </span>
            ) : null}
          </h1>

          <p className="hero-fade mt-5 max-w-md text-base leading-relaxed text-ink/70 md:text-lg">
            {property?.description}
          </p>

          <p className="hero-fade mt-6 flex flex-wrap items-baseline gap-x-2 font-display text-3xl font-semibold text-ink md:text-4xl">
            <span>{formatPrice(property?.price, property?.currency)}</span>
            {property?.price != null && property?.price_negotiable ? (
              <span className="text-lg font-medium text-ink/65 md:text-xl">negociables</span>
            ) : null}
          </p>

          <div className="hero-fade mt-6 flex flex-wrap gap-2">
            {[
              `${property?.area_sqm} m²`,
              `${property?.bedrooms} hab.`,
              `${property?.bathrooms} baños`,
              '2 parqueaderos',
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-stone bg-cloud/80 px-3 py-1.5 text-xs font-medium text-ink/80 backdrop-blur-sm"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="hero-fade mt-8 flex flex-wrap gap-3">
            <Link
              to="/recorrido"
              className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cloud transition hover:bg-ink/90"
            >
              Ver recorrido
            </Link>
            <Link
              to="/galeria"
              className="inline-flex items-center rounded-full border border-ink/12 bg-cloud px-6 py-3 text-sm font-semibold text-ink transition hover:bg-mist"
            >
              Ver fotos
            </Link>
          </div>

          <p className="hero-fade mt-6 text-sm leading-relaxed text-soft">
            {property?.address}
          </p>
        </div>

        {/* Composición visual: imagen integrada, no full-bleed crudo */}
        <div className="hero-visual relative lg:col-span-7 xl:col-span-7">
          <div className="relative mx-auto max-w-xl lg:ml-auto lg:max-w-none">
            {/* Marco arquitectónico */}
            <div className="relative overflow-hidden rounded-[2rem] bg-stone shadow-[0_40px_100px_-40px_rgba(20,20,20,0.35)] ring-1 ring-ink/5">
              <div className="aspect-[4/5] w-full sm:aspect-[5/6] lg:aspect-[4/5]">
                {heroImage ? (
                  <img
                    src={heroImage}
                    alt={`Fachada de ${title}`}
                    className="h-full w-full object-cover object-[center_30%]"
                  />
                ) : (
                  <div className="h-full w-full bg-sky" />
                )}
              </div>

              {/* Fundido hacia la página (izquierda / abajo) */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-mist/80 via-mist/20 to-transparent lg:from-mist/40" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/45 via-ink/10 to-transparent" />

              {/* Placa inferior integrada */}
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                <div className="rounded-2xl border border-cloud/30 bg-cloud/85 px-4 py-3 backdrop-blur-md md:px-5 md:py-4">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-soft">
                    Conjunto cerrado
                  </p>
                  <p className="mt-1 font-display text-xl font-medium text-ink md:text-2xl">
                    Fachada Lombardía
                  </p>
                  <p className="mt-1 text-xs text-soft md:text-sm">
                    AV Universitaria #42A-60
                  </p>
                </div>
              </div>
            </div>

            {/* Acento flotante de precio / área */}
            <div className="absolute -left-2 top-8 hidden rounded-2xl border border-cloud bg-cloud/95 px-4 py-3 shadow-nav backdrop-blur-md sm:block lg:-left-6">
              <p className="text-[10px] uppercase tracking-[0.18em] text-soft">Área</p>
              <p className="font-display text-2xl font-semibold text-ink">
                {property?.area_sqm}{' '}
                <span className="text-base font-normal text-soft">m²</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
