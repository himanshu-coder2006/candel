import { useEffect, useState } from 'react'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import { fallbackRestaurant } from './data/restaurantContent'
import ContactFormPage from './pages/ContactFormPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import OrderPage from './pages/OrderPage'
import ServicePage from './pages/ServicePage'
import { apiRequest } from './lib/api'
import './App.css'

const standaloneRoutes = ['order']
const pageSectionRoutes = ['home', 'menu', 'about', 'service', 'contact', 'contact-form']
const routes = [...pageSectionRoutes, ...standaloneRoutes]

function getRouteFromHash() {
  const route = window.location.hash.replace('#', '').toLowerCase()
  return routes.includes(route) ? route : 'home'
}

function App() {
  const [activeRoute, setActiveRoute] = useState(getRouteFromHash)
  const [restaurant, setRestaurant] = useState(fallbackRestaurant)
  const [source, setSource] = useState('fallback')

  useEffect(() => {
    const handleHashChange = () => {
      const route = getRouteFromHash()
      setActiveRoute(route)

      if (standaloneRoutes.includes(route)) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      window.setTimeout(() => {
        document.getElementById(route)?.scrollIntoView({ behavior: 'smooth' })
      }, 0)
    }

    window.addEventListener('hashchange', handleHashChange)
    setActiveRoute(getRouteFromHash())

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (standaloneRoutes.includes(activeRoute)) {
      return undefined
    }

    function updateActiveSection() {
      const viewportAnchor = window.scrollY + window.innerHeight * 0.42
      const currentRoute = pageSectionRoutes.findLast((route) => {
        const section = document.getElementById(route)
        return section && section.offsetTop <= viewportAnchor
      })

      if (currentRoute) {
        setActiveRoute(currentRoute)
      }
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [activeRoute])

  useEffect(() => {
    apiRequest('/api/restaurant')
      .then((data) => {
        setRestaurant(data)
        setSource(data.source || 'api')
      })
      .catch(() => {
        setSource('frontend fallback')
      })
  }, [])

  const pageProps = { restaurant, source }
  const isOrderPage = activeRoute === 'order'

  return (
    <main className="restaurant-page">
      <section className="site-frame">
        <SiteHeader activeRoute={activeRoute} />
        {isOrderPage ? (
          <OrderPage {...pageProps} />
        ) : (
          <>
            <HomePage restaurant={restaurant} />
            <MenuPage {...pageProps} />
            <AboutPage restaurant={restaurant} />
            <ServicePage />
            <ContactPage />
            <ContactFormPage />
          </>
        )}
        <SiteFooter />
      </section>
    </main>
  )
}

export default App
