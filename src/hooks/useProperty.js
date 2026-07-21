import { useMemo } from 'react'
import { property, video, markers, photos, heroImage } from '../data/property'

/** Fuente de datos local (sin backend). */
export function useProperty() {
  return useMemo(
    () => ({
      property,
      video,
      markers,
      photos,
      heroImage,
      loading: false,
      error: null,
    }),
    [],
  )
}
