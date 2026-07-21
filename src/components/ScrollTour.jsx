import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function isTouchDevice() {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(max-width: 768px)').matches
  )
}

function seekVideo(video, time) {
  if (!video || !Number.isFinite(time)) return
  if (video.readyState < 2) return
  if (video.seeking) return

  const next = Math.min(Math.max(time, 0), video.duration || time)
  try {
    if (typeof video.fastSeek === 'function') {
      video.fastSeek(next)
    } else {
      video.currentTime = next
    }
  } catch {
    /* ignore seek errors while decoding */
  }
}

export default function ScrollTour({ video, markers = [] }) {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const frameRef = useRef(null)
  const copyRef = useRef(null)
  const sideRef = useRef(null)
  const rafRef = useRef(0)
  const targetTimeRef = useRef(0)
  const progressRef = useRef(0)
  const lastProgressUiRef = useRef(-1)
  const seekingLockRef = useRef(false)

  const [duration, setDuration] = useState(Number(video?.duration_sec) || 0)
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(null)
  const [touch] = useState(() => isTouchDevice())

  const src =
    touch && video?.video_url_mobile ? video.video_url_mobile : video?.video_url
  const poster = video?.poster_url
  const orientation = video?.orientation || 'vertical'

  const sortedMarkers = useMemo(
    () =>
      [...markers].sort(
        (a, b) => Number(a.scroll_position) - Number(b.scroll_position),
      ),
    [markers],
  )

  const activeMarker = useMemo(() => {
    let current = null
    for (const marker of sortedMarkers) {
      if (Number(marker.scroll_position) <= progress) current = marker
      else break
    }
    return current
  }, [sortedMarkers, progress])

  // En móvil: menos altura de scroll = scrubbing más controlable
  const scrollVh =
    duration > 0
      ? Math.max(touch ? 220 : 300, Math.round(duration * (touch ? 22 : 36)))
      : touch
        ? 240
        : 340

  useEffect(() => {
    const el = videoRef.current
    if (!el || !src) return

    setReady(false)
    setError(null)

    const onLoaded = () => {
      const meta = el.duration || 0
      setDuration(Number(video?.duration_sec) > 0 ? Number(video.duration_sec) : meta)
      setReady(true)
      el.pause()
      el.currentTime = 0
    }
    const onError = () =>
      setError('No se pudo cargar el video. Revisa src/assets/video/video.mp4')

    el.addEventListener('loadedmetadata', onLoaded)
    el.addEventListener('error', onError)
    el.load()

    return () => {
      el.removeEventListener('loadedmetadata', onLoaded)
      el.removeEventListener('error', onError)
    }
  }, [src, video?.duration_sec])

  // Scrubbing por scroll (optimizado para móvil)
  useEffect(() => {
    const section = sectionRef.current
    const el = videoRef.current
    if (!section || !el || !ready || duration <= 0) return

    const seekThreshold = touch ? 0.12 : 0.05
    const uiThreshold = touch ? 0.01 : 0.004

    const sync = () => {
      const rect = section.getBoundingClientRect()
      const total = section.offsetHeight - window.innerHeight
      if (total <= 0) return
      const scrolled = Math.min(Math.max(-rect.top, 0), total)
      const p = scrolled / total
      progressRef.current = p
      targetTimeRef.current = p * duration

      if (Math.abs(p - lastProgressUiRef.current) >= uiThreshold) {
        lastProgressUiRef.current = p
        setProgress(p)
      }
    }

    const tick = () => {
      const v = videoRef.current
      if (v && Number.isFinite(targetTimeRef.current) && !seekingLockRef.current) {
        const delta = Math.abs(v.currentTime - targetTimeRef.current)
        if (delta > seekThreshold) {
          seekingLockRef.current = true
          const onSeeked = () => {
            seekingLockRef.current = false
            v.removeEventListener('seeked', onSeeked)
          }
          v.addEventListener('seeked', onSeeked)
          seekVideo(v, targetTimeRef.current)
          // Fallback si seeked no dispara
          window.setTimeout(() => {
            seekingLockRef.current = false
          }, touch ? 120 : 60)
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    sync()
    rafRef.current = requestAnimationFrame(tick)
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync, { passive: true })
    window.addEventListener('touchmove', sync, { passive: true })

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
      window.removeEventListener('touchmove', sync)
    }
  }, [ready, duration, touch])

  // GSAP overlays: más livianos en móvil
  useEffect(() => {
    const section = sectionRef.current
    if (!section || touch) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        { scale: 0.94, opacity: 0.75 },
        {
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '18% top',
            scrub: true,
          },
        },
      )

      gsap.fromTo(
        copyRef.current,
        { x: -32, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: '15% top',
            scrub: true,
          },
        },
      )

      gsap.fromTo(
        sideRef.current,
        { x: 32, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: '18% top',
            scrub: true,
          },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [ready, touch])

  useEffect(() => {
    if (!copyRef.current || touch) return
    gsap.fromTo(
      copyRef.current.querySelectorAll('[data-marker-copy]'),
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out' },
    )
  }, [activeMarker?.id, touch])

  if (!src) {
    return (
      <section id="recorrido" className="bg-mist px-6 py-24 text-center">
        <p className="section-label">Recorrido</p>
        <p className="mx-auto mt-4 max-w-lg text-soft">
          Coloca el video en <code className="text-ink">src/assets/video/video.mp4</code>.
        </p>
      </section>
    )
  }

  return (
    <section
      id="recorrido"
      ref={sectionRef}
      className="relative bg-mist"
      style={{ height: `${scrollVh}vh` }}
      aria-label="Recorrido en video"
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto grid h-full w-full max-w-7xl grid-cols-1 items-center gap-4 px-5 py-20 md:gap-6 md:px-8 md:py-24 lg:grid-cols-12 lg:gap-10">
          <div ref={copyRef} className="order-2 lg:order-1 lg:col-span-4">
            <p className="section-label">Recorrido guiado</p>
            <div data-marker-copy>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-ink md:text-4xl">
                {activeMarker?.label || 'Desplázate para explorar'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-soft md:mt-4 md:text-base">
                {activeMarker?.description ||
                  'El video avanza con el scroll. Baja para continuar y sube para volver.'}
              </p>
            </div>

            <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-stone md:mt-8">
              <div
                className="h-full rounded-full bg-ink"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-soft">
              {Math.round(progress * 100)}% del recorrido
            </p>
          </div>

          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <div
              ref={frameRef}
              className={`relative overflow-hidden rounded-[1.5rem] bg-ink shadow-[0_24px_60px_-20px_rgba(18,18,18,0.4)] ring-1 ring-ink/10 md:rounded-[1.75rem] ${
                orientation === 'horizontal'
                  ? 'aspect-video w-full max-w-xl'
                  : 'aspect-[9/16] h-[min(58svh,520px)] w-auto md:h-[min(72vh,640px)]'
              }`}
            >
              <video
                ref={videoRef}
                className="h-full w-full object-cover"
                src={src}
                poster={poster || undefined}
                muted
                playsInline
                preload="auto"
                disablePictureInPicture
                controls={false}
              />

              {!ready && !error && (
                <div className="absolute inset-0 flex items-center justify-center bg-ink/50">
                  <p className="text-sm text-cloud/80">Cargando video...</p>
                </div>
              )}
              {error && (
                <div className="absolute inset-0 flex items-center justify-center bg-ink/80 px-4 text-center">
                  <p className="text-sm text-cloud">{error}</p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-4 pt-14 md:p-5 md:pt-16">
                <p className="text-[10px] uppercase tracking-[0.18em] text-cloud/70 md:text-xs">
                  Apartamento Lombardía
                </p>
                <p className="mt-1 font-display text-base font-semibold text-cloud md:text-lg">
                  {activeMarker?.label || 'Inicio del tour'}
                </p>
              </div>
            </div>
          </div>

          <div ref={sideRef} className="order-3 hidden lg:col-span-3 lg:block">
            <p className="section-label mb-4">Espacios</p>
            <ul className="space-y-2">
              {sortedMarkers.length === 0 && (
                <li className="text-sm text-soft">Sin marcadores aún</li>
              )}
              {sortedMarkers.map((marker) => {
                const active = activeMarker?.id === marker.id
                return (
                  <li key={marker.id}>
                    <button
                      type="button"
                      className={`w-full rounded-xl px-3 py-2.5 text-left text-sm transition ${
                        active
                          ? 'bg-ink text-cloud'
                          : 'bg-cloud text-ink hover:bg-stone'
                      }`}
                      onClick={() => {
                        const section = sectionRef.current
                        if (!section) return
                        const total = section.offsetHeight - window.innerHeight
                        window.scrollTo({
                          top:
                            section.offsetTop +
                            Number(marker.scroll_position) * total,
                          behavior: 'smooth',
                        })
                      }}
                    >
                      <span className="font-medium">{marker.label}</span>
                      <span
                        className={`mt-0.5 block text-[11px] ${
                          active ? 'text-cloud/70' : 'text-soft'
                        }`}
                      >
                        {Math.round(Number(marker.scroll_position) * 100)}%
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
