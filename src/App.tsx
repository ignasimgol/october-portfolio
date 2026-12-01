import { useState, useRef, useEffect } from 'react'
import './App.css'
import Pics from './components/Pics'
import About from './components/About'
import ContactForm from './components/ContactForm'
import Navigation, { type Tab } from './components/Navigation'
import Brands from './components/Brands'
import HomeAds from './components/HomeAds'
import HomeSports from './components/HomeSports'
import VideoEditing from './components/VideoEditing'
import VideoTile from './components/VideoTile'
import { homeSportsImages } from './data/HomeSportsImages'

const featuredProjectIds = ['a34', 'a36', 'a33', 'a7', 'a35', 'a1', 'a6', 'p1']
const featuredProjectColors = [
  '#718362',
  '#a14b2c',
  '#405d76',
  '#856d50',
  '#5c485a',
  '#ad8052',
  '#4e7167',
  '#704d3b',
]
const featuredPhotoSeries = homeSportsImages.filter((image) => image.alt === 'Canada Manresa').slice(0, 4)

function App() {
  // Comprobación de página oculta por parámetro de URL (?page=video) o Hash (#video)
  const isVideoPage =
    window.location.pathname === '/video-editor' ||
    window.location.pathname.startsWith('/video-editor') ||
    window.location.search.includes('page=video') ||
    window.location.hash === '#video'

  if (isVideoPage) {
    return <VideoEditing />
  }


  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const featuredPhotoCarouselRef = useRef<HTMLDivElement | null>(null)
  // Notificación (toast)
  const [toast, setToast] = useState<string | null>(null)
  const [isContactHovered, setIsContactHovered] = useState(false)
  const navSentinelRef = useRef<HTMLDivElement | null>(null)
  const [, setIsNavStuck] = useState(false)

  const handleCopyEmail = async () => {
    const email = 'bymariadelrio@gmail.com'
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
      } else {
        const ta = document.createElement('textarea')
        ta.value = email
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }
      setToast('Email Copied')
      setTimeout(() => setToast(null), 2000)
    } catch {
      setToast('Email Copied')
      setTimeout(() => setToast(null), 2000)
    }
  }

type Video = {
  id: string
  title: string
  src: string
  category: 'personal' | 'commercials' | 'photo' | 'social_media'
  cover: string
}

  const videos: Video[] = [
    {
      id: 'a34',
      title: 'Brisa - Gin MG',
      src: 'https://player.vimeo.com/video/1222511612?title=0&amp;byline=0&amp;portrait=0&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479',
      category: 'commercials',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/abu%20dhabi/anuncis5.jpg'
    },
    {
      id: 'a36',
      title: 'Aperitvo - Le Tribute',
      src: 'https://player.vimeo.com/video/1222511614?title=0&amp;byline=0&amp;portrait=0&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479',
      category: 'commercials',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/abu%20dhabi/anuncis6.jpg'
    },
    {
      id: 'a33',
      title: 'Experience Abu Dhabi - GTS',
      src: 'https://player.vimeo.com/video/1222529789?title=0&amp;byline=0&amp;portrait=0&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479',
      category: 'commercials',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/covers/barca.png'
    },
    {
      id: 'a7',
      title: 'MiZa Tenants: Ripple - MiZa Abu Dhabi',
      src: 'https://player.vimeo.com/video/1222531085?title=0&amp;byline=0&amp;portrait=0&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479',
      category: 'commercials',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/covers/ripple.jpg'
    },
    {
      id: 'a35',
      title: 'Le Picnic - Veuve Clicquot',
      src: 'https://player.vimeo.com/video/1222511613?title=0&amp;byline=0&amp;portrait=0&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479',
      category: 'commercials',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/abu%20dhabi/anuncis3.jpg'
    },
    {
      id: 'a1',
      title: 'Rove Home - Dubai Marina',
      src: 'https://www.youtube.com/watch?v=izM1AenOZNo',
      category: 'commercials',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/covers/rove.jpg'
    },
    {
      id: 'a6',
      title: 'Santander Bienestando - Banco Santander',
      src: 'https://www.youtube.com/watch?v=zGRJN3-KhSI',
      category: 'commercials',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/covers/youtube.jpg'
    },
    {
      id: 'p1',
      title: 'UPS Spec Ad. Directed and Edited by Maria del Rio',
      src: 'https://player.vimeo.com/video/1222529136?title=0&amp;byline=0&amp;portrait=0&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479',
      category: 'commercials',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/covers/ups.jpg'
    },
    {
      id: 'a3',
      title: 'Securitas Direct con cerradura inteligente - Securitas Direct',
      src: 'https://player.vimeo.com/video/1222528656?title=0&amp;byline=0&amp;portrait=0&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479',
      category: 'commercials',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/covers/securitas.jpg'
    },
    {
      id: 's9',
      title: 'Bvlgari - Teatro Real',
      src: 'https://res.cloudinary.com/dwu8zidoo/video/upload/v1793570413/event_highlights_9-16.mp4',
      category: 'social_media',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/abu%20dhabi/bvlgari.jpg'
    },
    {
      id: 's10',
      title: 'Brisa - Gin MG',
      src: 'https://res.cloudinary.com/dwu8zidoo/video/upload/v1788796505/brisa.mp4',
      category: 'social_media',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/abu%20dhabi/anuncis1.jpg'
    },
     {
      id: 's21',
      title: 'Spirit',
      src: 'https://res.cloudinary.com/dwu8zidoo/video/upload/v1788796535/spirit.mp4',
      category: 'social_media',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/abu%20dhabi/WEB%20NEW/Captura%20de%20pantalla%202026-08-30%20a%20las%2023.01.22.png'
    },
     {
      id: 's11',
      title: 'Katia - Veuve Clicquot',
      src: 'https://res.cloudinary.com/dwu8zidoo/video/upload/v1788796527/katia.mp4',
      category: 'social_media',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/abu%20dhabi/anuncis4.jpg'
    },
     {
      id: 's12',
      title: 'Aperitvo - Le Tribute',
      src: 'https://res.cloudinary.com/dwu8zidoo/video/upload/v1788796528/letribute.mp4',
      category: 'social_media',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/abu%20dhabi/anuncis2.jpg'
    },
    {
      id: 's1',
      title: 'Hoops Sant Adrià',
      src: 'https://res.cloudinary.com/dwu8zidoo/video/upload/v1788796523/hoops.mp4',
      category: 'social_media',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/covers/hoops.jpeg'
    },
    {
      id: 'p2',
      title: 'Abu Dhabi Streets',
      src: 'https://res.cloudinary.com/dwu8zidoo/video/upload/v1788796503/abudhabi.mp4',
      category: 'social_media',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/covers/personal1.jpg'
    },
    {
      id: 's5',
      title: 'GTS Academy',
      src: 'https://res.cloudinary.com/dwu8zidoo/video/upload/v1788796505/yousef.mp4',
      category: 'social_media',
      cover: 'https://ik.imagekit.io/dhlq5fcy7w/abu%20dhabi/Captura%20de%20pantalla%202026-09-03%20a%20las%2019.33.39.png'
    },
   
  ]

  const filtered =
    activeTab === 'about' || activeTab === 'photo' || activeTab === 'contact' || activeTab === 'home'
      ? []
      : videos.filter((v) => v.category === activeTab)

  const activeFeaturedPhoto = featuredPhotoSeries[activePhotoIndex]
  const featuredPhotoCover = featuredPhotoSeries[(activePhotoIndex + 1) % featuredPhotoSeries.length]

  useEffect(() => {
    document.body.style.backgroundColor = isContactHovered ? '#FFDE59' : ''
    document.body.style.transition = 'background-color 300ms'
    return () => {
      document.body.style.backgroundColor = ''
      document.body.style.transition = ''
    }
  }, [isContactHovered])

  useEffect(() => {
    const el = navSentinelRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsNavStuck(!entry.isIntersecting)
      },
      {
        root: null,
        threshold: 0,
        rootMargin: '-16px 0px 0px 0px',
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Basic media protection: disable right-click and image drag (can be bypassed, but raises the bar)
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
    }

    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null
      if (target && target.tagName === 'IMG') {
        e.preventDefault()
      }
    }

    document.addEventListener('contextmenu', handleContextMenu)
    document.addEventListener('dragstart', handleDragStart)

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu)
      document.removeEventListener('dragstart', handleDragStart)
    }
  }, [])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('success') === 'true') {
      setToast('Message sent successfully!')
      setTimeout(() => setToast(null), 3000)
      window.history.replaceState({}, document.title, window.location.pathname)
    }
  }, [])

  return (
    <div className="min-h-screen bg-white p-2 md:p-4">
      <div className={`min-h-[calc(100vh-1rem)] overflow-hidden rounded-xl text-[#28251f] transition-colors duration-300 md:min-h-[calc(100vh-2rem)] ${isContactHovered ? 'bg-[#e7dfd2]' : 'bg-[#f1eee7]'}`}>
      {toast && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="bg-black text-white max-w-md w-11/12 rounded-md shadow-lg px-5 py-4">
            <p className="text-base md:text-lg font-semibold text-center">
              {toast}
            </p>
          </div>
        </div>
      )}
      <header className="mx-auto max-w-6xl px-5 py-5 md:px-10 md:pb-4 md:pt-6">
        <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-medium tracking-wide">Maria del Río</p>
          <div className="flex items-center gap-3 text-sm shrink-0">
            <a
              href="https://www.instagram.com/bymariadelrio"
              className="hidden md:inline-block text-black hover:text-[#013C88] hover:scale-125 transition-all duration-300"
              aria-label="Instagram"
              title="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
              >
                <path fillRule="evenodd" clipRule="evenodd" d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" fill="currentColor"/>
                <path d="M18 5C17.4477 5 17 5.44772 17 6C17 6.55228 17.4477 7 18 7C18.5523 7 19 6.55228 19 6C19 5.44772 18.5523 5 18 5Z" fill="currentColor"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M1.65396 4.27606C1 5.55953 1 7.23969 1 10.6V13.4C1 16.7603 1 18.4405 1.65396 19.7239C2.2292 20.8529 3.14708 21.7708 4.27606 22.346C5.55953 23 7.23969 23 10.6 23H13.4C16.7603 23 18.4405 23 19.7239 22.346C20.8529 21.7708 21.7708 20.8529 22.346 19.7239C23 18.4405 23 16.7603 23 13.4V10.6C23 7.23969 23 5.55953 22.346 4.27606C21.7708 3.14708 20.8529 2.2292 19.7239 1.65396C18.4405 1 16.7603 1 13.4 1H10.6C7.23969 1 5.55953 1 4.27606 1.65396C3.14708 2.2292 2.2292 3.14708 1.65396 4.27606ZM13.4 3H10.6C8.88684 3 7.72225 3.00156 6.82208 3.0751C5.94524 3.14674 5.49684 3.27659 5.18404 3.43597C4.43139 3.81947 3.81947 4.43139 3.43597 5.18404C3.27659 5.49684 3.14674 5.94524 3.0751 6.82208C3.00156 7.72225 3 8.88684 3 10.6V13.4C3 15.1132 3.00156 16.2777 3.0751 17.1779C3.14674 18.0548 3.27659 18.5032 3.43597 18.816C3.81947 19.5686 4.43139 20.1805 5.18404 20.564C5.49684 20.7234 5.94524 20.8533 6.82208 20.9249C7.72225 20.9984 8.88684 21 10.6 21H13.4C15.1132 21 16.2777 20.9984 17.1779 20.9249C18.0548 20.8533 18.5032 20.7234 18.816 20.564C19.5686 20.1805 20.1805 19.5686 20.564 18.816C20.7234 18.5032 20.8533 18.0548 20.9249 17.1779C20.9984 16.2777 21 15.1132 21 13.4V10.6C21 8.88684 20.9984 7.72225 20.9249 6.82208C20.8533 5.94524 20.7234 5.49684 20.564 5.18404C20.1805 4.43139 19.5686 3.81947 18.816 3.43597C18.5032 3.27659 18.0548 3.14674 17.1779 3.0751C16.2777 3.00156 15.1132 3 13.4 3Z" fill="currentColor"/>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/maria-del-rio-/"
              className="hidden md:inline-block text-black hover:text-[#013C88] hover:scale-125 transition-all duration-300"
              aria-label="LinkedIn"
              title="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="28" 
                height="28" 
                viewBox="0 0 24 24" 
                fill="none" 
              >
                <path d="M18.72 3.99997H5.37C5.19793 3.99191 5.02595 4.01786 4.86392 4.07635C4.70189 4.13484 4.55299 4.22471 4.42573 4.34081C4.29848 4.45692 4.19537 4.59699 4.12232 4.75299C4.04927 4.909 4.0077 5.07788 4 5.24997V18.63C4.01008 18.9901 4.15766 19.3328 4.41243 19.5875C4.6672 19.8423 5.00984 19.9899 5.37 20H18.72C19.0701 19.9844 19.4002 19.8322 19.6395 19.5761C19.8788 19.32 20.0082 18.9804 20 18.63V5.24997C20.0029 5.08247 19.9715 4.91616 19.9078 4.76122C19.8441 4.60629 19.7494 4.466 19.6295 4.34895C19.5097 4.23191 19.3672 4.14059 19.2108 4.08058C19.0544 4.02057 18.8874 3.99314 18.72 3.99997ZM9 17.34H6.67V10.21H9V17.34ZM7.89 9.12997C7.72741 9.13564 7.5654 9.10762 7.41416 9.04768C7.26291 8.98774 7.12569 8.89717 7.01113 8.78166C6.89656 8.66615 6.80711 8.5282 6.74841 8.37647C6.6897 8.22474 6.66301 8.06251 6.67 7.89997C6.66281 7.73567 6.69004 7.57169 6.74995 7.41854C6.80986 7.26538 6.90112 7.12644 7.01787 7.01063C7.13463 6.89481 7.2743 6.80468 7.42793 6.74602C7.58157 6.68735 7.74577 6.66145 7.91 6.66997C8.07259 6.66431 8.2346 6.69232 8.38584 6.75226C8.53709 6.8122 8.67431 6.90277 8.78887 7.01828C8.90344 7.13379 8.99289 7.27174 9.05159 7.42347C9.1103 7.5752 9.13699 7.73743 9.13 7.89997C9.13719 8.06427 9.10996 8.22825 9.05005 8.3814C8.99014 8.53456 8.89888 8.6735 8.78213 8.78931C8.66537 8.90513 8.5257 8.99526 8.37207 9.05392C8.21843 9.11259 8.05423 9.13849 7.89 9.12997ZM17.34 17.34H15V13.44C15 12.51 14.67 11.87 13.84 11.87C13.5822 11.8722 13.3313 11.9541 13.1219 12.1045C12.9124 12.2549 12.7546 12.4664 12.67 12.71C12.605 12.8926 12.5778 13.0865 12.59 13.28V17.34H10.29V10.21H12.59V11.21C12.7945 10.8343 13.0988 10.5225 13.4694 10.3089C13.84 10.0954 14.2624 9.98848 14.69 9.99997C16.2 9.99997 17.34 11 17.34 13.13V17.34Z" fill="currentColor"/>
              </svg>
            </a>
            <button
              className="rounded-full border border-[#28251f]/30 px-4 py-2 transition hover:bg-[#28251f] hover:text-white"
              onClick={() => setActiveTab('contact')}
              onMouseEnter={() => setIsContactHovered(true)}
              onMouseLeave={() => setIsContactHovered(false)}
            >
              Contact Me
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-[1.15fr_0.85fr] md:items-end">
          <h1 className="font-serif text-5xl font-normal leading-[0.95] tracking-[-0.055em] sm:text-6xl md:text-7xl">
            Maria del Río
          </h1>
          <div className="max-w-sm text-sm leading-5 text-[#625c52] md:justify-self-end">
            <p>Filmmaker, fotógrafa y editora de vídeo en Barcelona.</p>
            <p className="mt-3 text-[10px] uppercase tracking-[0.15em] text-[#8a8276]">
              Commercials / Social Media / Sports / Weddings
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div ref={navSentinelRef} className="hidden md:block h-px" />
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

        <main className="pb-12">
        {activeTab === 'about' ? (
          <About
            onContactClick={() => setActiveTab('contact')}
            onContactHoverChange={setIsContactHovered}
          />
        ) : activeTab === 'photo' ? (
          <>
            <Pics />
            <section className="mt-12 space-y-4">
              <h2 className="font-serif text-2xl md:text-3xl">Fotografía deportiva</h2>
              <HomeSports />
            </section>
          </>
        ) : activeTab === 'contact' ? (
          <ContactForm />
        ) : activeTab === 'home' ? (
            <div className="space-y-8 pb-8 md:space-y-10">
              <section className="space-y-3">
                <div className="flex items-end justify-between gap-3">
                  <h2 className="font-serif text-2xl font-normal md:text-3xl">Trabajos destacados</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('commercials')}
                    className="text-right text-[11px] text-[#8a5139] hover:underline"
                  >
                    Ver todos los trabajos <span aria-hidden="true">→</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1 md:grid-cols-4">
                  {featuredProjectIds.map((videoId, index) => {
                    const video = videos.find((item) => item.id === videoId)
                    if (!video) return null

                    return (
                      <article key={video.id} className="relative min-w-0 overflow-hidden">
                        <VideoTile
                          src={video.src}
                          title={video.title}
                          cover={video.cover}
                          aspect="aspect-[1.8/1]"
                          className="!rounded-none"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 flex flex-col justify-end p-3 text-white"
                          style={{
                            backgroundImage: `linear-gradient(0deg, ${featuredProjectColors[index]}F2 0%, ${featuredProjectColors[index]}80 48%, transparent 100%)`,
                          }}
                        >
                          <span className="line-clamp-2 text-xs font-medium leading-4 sm:text-sm">{video.title}</span>
                          <span className="mt-1 text-[10px] leading-3 text-white/90 sm:text-xs">Ver vídeo ↗</span>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>

              <section className="space-y-3">
                <div className="flex items-end justify-between gap-3">
                  <h2 className="font-serif text-2xl font-normal md:text-3xl">Social Media</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('social_media')}
                    className="text-right text-[11px] text-[#8a5139] hover:underline"
                  >
                    Ver todos los vídeos <span aria-hidden="true">→</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {videos.filter((video) => video.category === 'social_media').slice(0, 5).map((video) => (
                    <article key={video.id} className="min-w-0">
                      <VideoTile
                        src={video.src}
                        title={video.title}
                        cover={video.cover}
                        aspect="aspect-[9/16]"
                      />
                      <p className="mt-2 text-xs">{video.title}</p>
                    </article>
                  ))}
                </div>
              </section>

              <section className="space-y-3">
                <div className="flex items-end justify-between gap-3">
                  <h2 className="font-serif text-3xl font-normal md:text-4xl">Foto</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('photo')}
                    className="text-right text-sm text-[#8a5139] hover:underline md:text-base"
                  >
                    Ver todas las series <span aria-hidden="true">→</span>
                  </button>
                </div>
                <div className="grid gap-1 bg-[#faf9f5] p-1 sm:grid-cols-2">
                  <div className="relative aspect-square overflow-hidden sm:aspect-auto sm:min-h-[460px] md:min-h-[540px] xl:min-h-[620px]">
                    <img
                      src={activeFeaturedPhoto.src}
                      alt="Canada Manresa, fotografía de baloncesto"
                      loading="lazy"
                      className="absolute inset-0 hidden h-full w-full object-cover sm:block"
                    />
                    <div
                      ref={featuredPhotoCarouselRef}
                      onScroll={(event) => {
                        const carousel = event.currentTarget
                        const nextIndex = Math.round(carousel.scrollLeft / Math.max(carousel.clientWidth, 1))
                        setActivePhotoIndex((current) => current === nextIndex ? current : nextIndex)
                      }}
                      className="absolute inset-0 flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:hidden"
                      aria-label="Galería de fotos de Canada Manresa"
                    >
                      {featuredPhotoSeries.map((photo, index) => (
                        <div key={photo.src} className="h-full w-full flex-none snap-center [scroll-snap-stop:always]">
                          <img
                            src={photo.src}
                            alt={`Canada Manresa, foto ${index + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="absolute inset-x-0 bottom-4 hidden justify-center gap-2 sm:flex">
                      {featuredPhotoSeries.map((photo, index) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setActivePhotoIndex(index)}
                          aria-label={`Ver foto ${index + 1} de Canada Manresa`}
                          aria-pressed={activePhotoIndex === index}
                          className={`h-16 w-12 overflow-hidden border-2 bg-white transition sm:h-24 sm:w-16 md:h-28 md:w-20 ${
                            activePhotoIndex === index ? 'scale-105 border-white' : 'border-white/70 opacity-85'
                          }`}
                        >
                          <img src={photo.src} alt="" className="h-full w-full object-cover" loading="lazy" />
                        </button>
                      ))}
                    </div>
                    <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 sm:hidden">
                      {featuredPhotoSeries.map((photo, index) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => featuredPhotoCarouselRef.current?.scrollTo({
                            left: index * (featuredPhotoCarouselRef.current?.clientWidth ?? 0),
                            behavior: 'smooth',
                          })}
                          aria-label={`Ir a la foto ${index + 1} de Canada Manresa`}
                          aria-pressed={activePhotoIndex === index}
                          className={`h-2 w-2 rounded-full transition ${
                            activePhotoIndex === index ? 'bg-white scale-110' : 'bg-white/55'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex min-h-[460px] flex-col items-center justify-around bg-[#faf9f5] px-5 py-8 text-center sm:px-7 md:min-h-[540px] xl:min-h-[620px]">
                    <p className="text-sm text-[#746d62]">Serie 1 de 4</p>
                    <h3 className="font-sans text-5xl font-black uppercase leading-[0.84] tracking-[-0.07em] sm:text-5xl md:text-7xl">
                      Canadá<br />Manresa
                    </h3>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveTab('photo')}
                        aria-label="Abrir la serie de fotos Canada Manresa"
                        className="h-56 w-40 overflow-hidden rounded-2xl sm:h-64 sm:w-48 md:h-80 md:w-56"
                      >
                        <img
                          src={featuredPhotoCover.src}
                          alt="Portada de la serie Canada Manresa"
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </button>
                    </div>
                    <p className="max-w-xs text-sm font-medium leading-6">
                      Baloncesto en Manresa, capturado desde dentro de la pista.
                    </p>
                  </div>
                </div>
              </section>

              <section className="border-y border-[#28251f]/15 py-5 text-center">
                <p className="text-xs text-[#746d62]">Han confiado en mí</p>
                <Brands />
              </section>

              <section className="grid items-center gap-5 border-y border-[#28251f]/15 py-6 md:grid-cols-[0.7fr_1fr] md:gap-10 md:py-8">
                <img
                  src="https://ik.imagekit.io/dhlq5fcy7w/profile/about%20(1).jpg?updatedAt=1771702031099"
                  alt="Maria del Río"
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover object-[center_28%] md:aspect-[4/3]"
                />
                <div className="max-w-xl md:py-6">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8a5139]">Sobre mí</p>
                  <h2 className="mt-3 font-serif text-2xl leading-tight tracking-[-0.03em] sm:text-3xl md:text-4xl">
                    Actualmente freelance en Barcelona. Disponible para proyectos y colaboraciones.
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('about')}
                    className="mt-5 inline-flex min-h-11 items-center gap-3 rounded-full border border-[#8a5139]/35 px-5 text-sm font-medium text-[#8a5139] transition-colors hover:bg-[#8a5139] hover:text-[#faf9f5]"
                  >
                    Más sobre mí <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </section>

              <section className="space-y-2 pt-2">
                <h2 className="text-center font-serif text-2xl md:text-3xl">Creamos algo juntos?</h2>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mx-auto block text-xs hover:underline"
                >
                  bymariadelrio@gmail.com
                </button>
              </section>
            </div>
        ) : activeTab === 'social_media' ? (
          <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {filtered.map((v) => (
              <div key={v.id} className="flex flex-col">
                <VideoTile src={v.src} title={v.title} cover={v.cover} aspect="aspect-[9/16]" />
                <div className="mt-2 text-xs text-black">
                  {v.title}
                </div>
              </div>
            ))}
          </section>
        ) : (
          <>
            <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map((v) => (
                <div key={v.id} className="flex flex-col">
                  <VideoTile src={v.src} title={v.title} cover={v.cover} />
                  <div className="mt-2 text-xs text-black">
                    {v.title}
                  </div>
                </div>
              ))}
            </section>
            <section className="mt-12 space-y-4">
              <h2 className="font-serif text-2xl md:text-3xl">Imágenes de campañas</h2>
              <HomeAds showVideos={false} />
            </section>
          </>
        )}
        </main>
      </div>

      <footer className="mx-auto max-w-6xl border-t border-[#28251f]/15 px-5 py-4 md:px-10">
        <div className="flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/bymariadelrio"
              className="inline-block text-black hover:text-[#013C88] hover:scale-125 transition-all duration-300"
              aria-label="Instagram"
              title="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
              >
                <path fillRule="evenodd" clipRule="evenodd" d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" fill="currentColor"/>
                <path d="M18 5C17.4477 5 17 5.44772 17 6C17 6.55228 17.4477 7 18 7C18.5523 7 19 6.55228 19 6C19 5.44772 18.5523 5 18 5Z" fill="currentColor"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M1.65396 4.27606C1 5.55953 1 7.23969 1 10.6V13.4C1 16.7603 1 18.4405 1.65396 19.7239C2.2292 20.8529 3.14708 21.7708 4.27606 22.346C5.55953 23 7.23969 23 10.6 23H13.4C16.7603 23 18.4405 23 19.7239 22.346C20.8529 21.7708 21.7708 20.8529 22.346 19.7239C23 18.4405 23 16.7603 23 13.4V10.6C23 7.23969 23 5.55953 22.346 4.27606C21.7708 3.14708 20.8529 2.2292 19.7239 1.65396C18.4405 1 16.7603 1 13.4 1H10.6C7.23969 1 5.55953 1 4.27606 1.65396C3.14708 2.2292 2.2292 3.14708 1.65396 4.27606ZM13.4 3H10.6C8.88684 3 7.72225 3.00156 6.82208 3.0751C5.94524 3.14674 5.49684 3.27659 5.18404 3.43597C4.43139 3.81947 3.81947 4.43139 3.43597 5.18404C3.27659 5.49684 3.14674 5.94524 3.0751 6.82208C3.00156 7.72225 3 8.88684 3 10.6V13.4C3 15.1132 3.00156 16.2777 3.0751 17.1779C3.14674 18.0548 3.27659 18.5032 3.43597 18.816C3.81947 19.5686 4.43139 20.1805 5.18404 20.564C5.49684 20.7234 5.94524 20.8533 6.82208 20.9249C7.72225 20.9984 8.88684 21 10.6 21H13.4C15.1132 21 16.2777 20.9984 17.1779 20.9249C18.0548 20.8533 18.5032 20.7234 18.816 20.564C19.5686 20.1805 20.1805 19.5686 20.564 18.816C20.7234 18.5032 20.8533 18.0548 20.9249 17.1779C20.9984 16.2777 21 15.1132 21 13.4V10.6C21 8.88684 20.9984 7.72225 20.9249 6.82208C20.8533 5.94524 20.7234 5.49684 20.564 5.18404C20.1805 4.43139 19.5686 3.81947 18.816 3.43597C18.5032 3.27659 18.0548 3.14674 17.1779 3.0751C16.2777 3.00156 15.1132 3 13.4 3Z" fill="currentColor"/>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/maria-del-rio-/"
              className="inline-block text-black hover:text-[#013C88] hover:scale-125 transition-all duration-300"
              aria-label="LinkedIn"
              title="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="28" 
                height="28" 
                viewBox="0 0 24 24" 
                fill="none" 
              >
                <path d="M18.72 3.99997H5.37C5.19793 3.99191 5.02595 4.01786 4.86392 4.07635C4.70189 4.13484 4.55299 4.22471 4.42573 4.34081C4.29848 4.45692 4.19537 4.59699 4.12232 4.75299C4.04927 4.909 4.0077 5.07788 4 5.24997V18.63C4.01008 18.9901 4.15766 19.3328 4.41243 19.5875C4.6672 19.8423 5.00984 19.9899 5.37 20H18.72C19.0701 19.9844 19.4002 19.8322 19.6395 19.5761C19.8788 19.32 20.0082 18.9804 20 18.63V5.24997C20.0029 5.08247 19.9715 4.91616 19.9078 4.76122C19.8441 4.60629 19.7494 4.466 19.6295 4.34895C19.5097 4.23191 19.3672 4.14059 19.2108 4.08058C19.0544 4.02057 18.8874 3.99314 18.72 3.99997ZM9 17.34H6.67V10.21H9V17.34ZM7.89 9.12997C7.72741 9.13564 7.5654 9.10762 7.41416 9.04768C7.26291 8.98774 7.12569 8.89717 7.01113 8.78166C6.89656 8.66615 6.80711 8.5282 6.74841 8.37647C6.6897 8.22474 6.66301 8.06251 6.67 7.89997C6.66281 7.73567 6.69004 7.57169 6.74995 7.41854C6.80986 7.26538 6.90112 7.12644 7.01787 7.01063C7.13463 6.89481 7.2743 6.80468 7.42793 6.74602C7.58157 6.68735 7.74577 6.66145 7.91 6.66997C8.07259 6.66431 8.2346 6.69232 8.38584 6.75226C8.53709 6.8122 8.67431 6.90277 8.78887 7.01828C8.90344 7.13379 8.99289 7.27174 9.05159 7.42347C9.1103 7.5752 9.13699 7.73743 9.13 7.89997C9.13719 8.06427 9.10996 8.22825 9.05005 8.3814C8.99014 8.53456 8.89888 8.6735 8.78213 8.78931C8.66537 8.90513 8.5257 8.99526 8.37207 9.05392C8.21843 9.11259 8.05423 9.13849 7.89 9.12997ZM17.34 17.34H15V13.44C15 12.51 14.67 11.87 13.84 11.87C13.5822 11.8722 13.3313 11.9541 13.1219 12.1045C12.9124 12.2549 12.7546 12.4664 12.67 12.71C12.605 12.8926 12.5778 13.0865 12.59 13.28V17.34H10.29V10.21H12.59V11.21C12.7945 10.8343 13.0988 10.5225 13.4694 10.3089C13.84 10.0954 14.2624 9.98848 14.69 9.99997C16.2 9.99997 17.34 11 17.34 13.13V17.34Z" fill="currentColor"/>
              </svg>
            </a>
          </div>
          <div className="flex items-center gap-3 text-[#746d62]">
            <span>Barcelona</span>
            <span aria-hidden="true">·</span>
            <span>© 2026</span>
          </div>
        </div>
      </footer>
      </div>
    </div>
  )
}

export default App
