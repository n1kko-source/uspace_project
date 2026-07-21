import { useEffect, useRef, useState } from 'react'
import { Viewer } from '@photo-sphere-viewer/core'
import { MarkersPlugin } from '@photo-sphere-viewer/markers-plugin'
import '@photo-sphere-viewer/core/index.css'
import '@photo-sphere-viewer/markers-plugin/index.css'

export default function PanoramaViewer({ scene, onSceneChange }) {
  const containerRef = useRef(null)
  const viewerRef = useRef(null)
  const [loadError, setLoadError] = useState(null)

  useEffect(() => {
    if (!containerRef.current || !scene?.image_url) return

    let cancelled = false
    setLoadError(null)

    if (viewerRef.current) {
      viewerRef.current.destroy()
      viewerRef.current = null
    }

    const hotspots = Array.isArray(scene.hotspots) ? scene.hotspots : []

    const viewer = new Viewer({
      container: containerRef.current,
      panorama: scene.image_url,
      caption: scene.name,
      plugins: [
        [
          MarkersPlugin,
          {
            markers: hotspots.map((h) => ({
              id: h.id,
              position: { pitch: `${h.pitch}deg`, yaw: `${h.yaw}deg` },
              tooltip: h.label,
              html: `<div class="hotspot-marker">${h.label}</div>`,
            })),
          },
        ],
      ],
      navbar: ['zoom', 'fullscreen'],
      loadingTxt: 'Cargando espacio...',
      defaultZoomLvl: 50,
      lang: {
        loading: 'Cargando espacio...',
        loadError: 'No se pudo cargar el panorama 360°',
      },
    })

    viewer.addEventListener('ready', () => {
      if (!cancelled) setLoadError(null)
    })

    viewer.addEventListener('panorama-error', ({ error }) => {
      if (cancelled) return
      setLoadError(
        error?.message ||
          'La imagen no es un panorama equirectangular 360° válido (debe ser proporción 2:1).',
      )
    })

    const markers = viewer.getPlugin(MarkersPlugin)
    markers.addEventListener('select-marker', ({ marker }) => {
      const hotspot = hotspots.find((h) => h.id === marker.id)
      if (hotspot?.target_scene_id) onSceneChange(hotspot.target_scene_id)
    })

    viewerRef.current = viewer

    return () => {
      cancelled = true
      if (viewerRef.current) {
        viewerRef.current.destroy()
        viewerRef.current = null
      }
    }
  }, [scene?.id, scene?.image_url]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="h-full w-full" />
      {loadError && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/80 px-6 text-center">
          <div className="max-w-md space-y-2">
            <p className="text-lg font-medium text-text">No se pudo mostrar el espacio</p>
            <p className="text-sm text-accent">{loadError}</p>
            <p className="text-xs text-muted">
              Photo Sphere Viewer necesita imágenes equirectangulares 360° con proporción
              exacta 2:1 (ej. 4000×2000). Las fotos verticales de celular no funcionan.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
