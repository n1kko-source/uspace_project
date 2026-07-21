import { useEffect, useMemo, useRef } from 'react'
import { useAutoAnimate } from '@formkit/auto-animate/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function PhotoCard({ photo, index, className = '' }) {
  return (
    <li className={`gallery-item overflow-hidden rounded-2xl bg-stone ${className}`}>
      <figure className="group relative h-full">
        <img
          src={photo.image_url}
          alt={photo.caption || `Foto ${index + 1}`}
          className="h-full min-h-[220px] w-full object-cover transition duration-700 group-hover:scale-[1.02]"
          loading="lazy"
        />
        {photo.caption && (
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/65 via-ink/20 to-transparent px-4 pb-4 pt-12 text-sm text-cloud">
            {photo.caption}
          </figcaption>
        )}
      </figure>
    </li>
  )
}

export default function Gallery({ photos = [], fallbackPoster }) {
  const sectionRef = useRef(null)
  const [listRef] = useAutoAnimate()

  const items = useMemo(
    () =>
      photos.length > 0
        ? photos
        : fallbackPoster
          ? [{ id: 'poster', image_url: fallbackPoster, caption: 'Vista principal' }]
          : [],
    [photos, fallbackPoster],
  )

  const mainPhotos = useMemo(
    () => items.filter((photo) => !photo.pairGroup),
    [items],
  )

  const pairedPhotos = useMemo(
    () => items.filter((photo) => photo.pairGroup === 'primer_piso'),
    [items],
  )

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.from('.gallery-head', {
        opacity: 0,
        y: 28,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
        },
      })

      gsap.from('.gallery-item', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
        },
      })
    }, section)

    return () => ctx.revert()
  }, [items.length])

  return (
    <section id="galeria" ref={sectionRef} className="bg-cloud px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="gallery-head max-w-2xl">
          <p className="section-label">Galería</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-5xl">
            Descubre cada rincón
          </h2>
          <p className="mt-4 text-soft">
            Una selección luminosa de espacios del Apartamento Lombardía.
          </p>
        </div>

        {items.length === 0 ? (
          <p className="mt-12 text-sm text-soft">
            Aún no hay fotos. Añádelas en <code>src/assets/imagenes/</code> y
            regístralas en <code>src/data/property.js</code>.
          </p>
        ) : (
          <>
            <ul
              ref={listRef}
              className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {mainPhotos.map((photo, index) => (
                <PhotoCard key={photo.id || photo.image_url} photo={photo} index={index} />
              ))}
            </ul>

            {pairedPhotos.length > 0 && (
              <div className="mt-10">
                <p className="section-label">Primer piso</p>
                <ul className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {pairedPhotos.map((photo, index) => (
                    <PhotoCard
                      key={photo.id || photo.image_url}
                      photo={photo}
                      index={mainPhotos.length + index}
                    />
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
