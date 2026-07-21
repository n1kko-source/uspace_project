import { useEffect, useMemo, useRef, useState } from 'react'

/**
 * Video controlado por scroll (bajar avanza, subir retrocede).
 * markers: [{ id, label, description, scroll_position }] con scroll_position en 0..1
 */
export default function ScrollVideo({
  src,
  poster,
  markers = [],
  durationSec,
  orientation = 'vertical',
}) {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const rafRef = useRef(0)
  const targetTimeRef = useRef(0)

  const [duration, setDuration] = useState(Number(durationSec) || 0)
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(null)

  const sortedMarkers = useMemo(
    () =>
      [...markers].sort(
        (a, b) => Number(a.scroll_position) - Number(b.scroll_position),
      ),
    [markers],
  )

  const activeMarker = useMemo(() => {
    if (!sortedMarkers.length) return null
    let current = null
    for (const marker of sortedMarkers) {
      if (Number(marker.scroll_position) <= progress) current = marker
      else break
    }
    return current
  }, [sortedMarkers, progress])

  const scrollVh =
    duration > 0 ? Math.max(280, Math.round(duration * 35)) : 320

  const isVertical = orientation !== 'horizontal'

  useEffect(() => {
    const video = videoRef.current
    if (!video || !src) return

    setReady(false)
    setError(null)

    const onLoaded = () => {
      const metaDuration = video.duration || 0
      setDuration(Number(durationSec) > 0 ? Number(durationSec) : metaDuration)
      setReady(true)
      video.pause()
      video.currentTime = 0
    }

    const onError = () => {
      setError(
        'No se pudo cargar el video. Verifica property_video.video_url en Supabase.',
      )
    }

    video.addEventListener('loadedmetadata', onLoaded)
    video.addEventListener('error', onError)
    video.load()

    return () => {
      video.removeEventListener('loadedmetadata', onLoaded)
      video.removeEventListener('error', onError)
    }
  }, [src, durationSec])

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video || !ready || duration <= 0) return

    const syncFromScroll = () => {
      const rect = section.getBoundingClientRect()
      const total = section.offsetHeight - window.innerHeight
      if (total <= 0) return

      const scrolled = Math.min(Math.max(-rect.top, 0), total)
      const p = scrolled / total
      targetTimeRef.current = p * duration
      setProgress(p)
    }

    const tick = () => {
      const videoEl = videoRef.current
      if (videoEl && Number.isFinite(targetTimeRef.current)) {
        const delta = Math.abs(videoEl.currentTime - targetTimeRef.current)
        if (delta > 0.04) {
          try {
            videoEl.currentTime = targetTimeRef.current
          } catch {
            // seek rechazado mientras decodifica
          }
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    syncFromScroll()
    rafRef.current = requestAnimationFrame(tick)
    window.addEventListener('scroll', syncFromScroll, { passive: true })
    window.addEventListener('resize', syncFromScroll)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('scroll', syncFromScroll)
      window.removeEventListener('resize', syncFromScroll)
    }
  }, [ready, duration])

  if (!src) {
    return (
      <div className="flex h-screen items-center justify-center bg-primary px-6 text-center">
        <p className="max-w-md text-sm text-accent">
          No hay video en <code>property_video</code>. Inserta una fila con{' '}
          <code>video_url</code> pública en Supabase Storage.
        </p>
      </div>
    )
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-black"
      style={{ height: `${scrollVh}vh` }}
      aria-label="Tour en video controlado por scroll"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-black">
        <video
          ref={videoRef}
          className={
            isVertical
              ? 'h-full w-full object-cover object-center'
              : 'h-full w-full object-contain object-center'
          }
          src={src}
          poster={poster || undefined}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          controls={false}
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 to-transparent" />

        {/* Barra de progreso + ticks de marcadores */}
        <div className="absolute inset-x-0 top-0 z-10 h-1 bg-white/10" aria-hidden="true">
          <div
            className="h-full bg-accent transition-[width] duration-75 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
          {sortedMarkers.map((marker) => (
            <span
              key={marker.id}
              className="absolute top-0 h-full w-0.5 -translate-x-1/2 bg-white/50"
              style={{ left: `${Number(marker.scroll_position) * 100}%` }}
              title={marker.label}
            />
          ))}
        </div>

        {/* Etiqueta del marcador activo */}
        {activeMarker && (
          <div className="absolute bottom-24 left-1/2 z-10 w-[min(90%,22rem)] -translate-x-1/2 rounded-md bg-black/55 px-4 py-3 text-center backdrop-blur-sm">
            <p className="text-sm font-semibold text-text">{activeMarker.label}</p>
            {activeMarker.description && (
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {activeMarker.description}
              </p>
            )}
          </div>
        )}

        {/* Lista lateral de espacios (desktop) */}
        {sortedMarkers.length > 0 && (
          <nav
            className="absolute right-3 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-2 md:flex"
            aria-label="Espacios del recorrido"
          >
            {sortedMarkers.map((marker) => {
              const active = activeMarker?.id === marker.id
              return (
                <button
                  key={marker.id}
                  type="button"
                  className={`rounded-md px-2 py-1 text-left text-[11px] transition ${
                    active
                      ? 'bg-accent text-white'
                      : 'bg-black/40 text-white/70 hover:bg-black/60'
                  }`}
                  onClick={() => {
                    const section = sectionRef.current
                    if (!section) return
                    const total = section.offsetHeight - window.innerHeight
                    const top =
                      section.offsetTop + Number(marker.scroll_position) * total
                    window.scrollTo({ top, behavior: 'smooth' })
                  }}
                >
                  {marker.label}
                </button>
              )
            })}
          </nav>
        )}

        {!ready && !error && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/60">
            <p className="text-sm text-muted">Cargando video...</p>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/80 px-6 text-center">
            <p className="max-w-md text-sm text-accent">{error}</p>
          </div>
        )}

        {ready && progress < 0.02 && (
          <p className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-xs tracking-wide text-white/80">
            Desplázate hacia abajo para recorrer
          </p>
        )}
      </div>
    </section>
  )
}
