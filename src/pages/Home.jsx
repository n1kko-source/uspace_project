import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import Hero from '../components/Hero'
import ScrollTour from '../components/ScrollTour'
import Gallery from '../components/Gallery'
import PropertyInfo from '../components/PropertyInfo'
import { useProperty } from '../hooks/useProperty'
import { useLenis } from '../hooks/useLenis'

const SECTION_BY_PATH = {
  '/': 'inicio',
  '/inicio': 'inicio',
  '/recorrido': 'recorrido',
  '/galeria': 'galeria',
  '/detalles': 'detalles',
  '/contacto': 'contacto',
}

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return

  // Desplaza con offset por el header fijo
  const top = el.getBoundingClientRect().top + window.scrollY - 88
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
}

export default function Home() {
  useLenis()
  const { pathname } = useLocation()
  const { property, video, markers, photos, heroImage } = useProperty()

  useEffect(() => {
    const sectionId = SECTION_BY_PATH[pathname]
    if (!sectionId) return

    const timer = window.setTimeout(() => {
      if (sectionId === 'inicio' && pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      scrollToSection(sectionId)
    }, 60)

    return () => window.clearTimeout(timer)
  }, [pathname])

  return (
    <div className="bg-mist">
      <SiteHeader property={property} />
      <Hero property={property} heroImage={heroImage} />
      <ScrollTour video={video} markers={markers} />
      <Gallery photos={photos} fallbackPoster={heroImage} />
      <PropertyInfo property={property} />
      <footer className="border-t border-stone bg-cloud px-5 py-8 text-center text-xs text-soft md:px-8">
        © {new Date().getFullYear()} Apartamento Lombardía
      </footer>
    </div>
  )
}
