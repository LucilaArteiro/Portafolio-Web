/* =========================================
   LUCILA ARTEIRO — LUCILA STUDIO
   studio.js

   Interacciones de la página Studio
========================================= */

document.addEventListener('DOMContentLoaded', () => {
  /* =======================================
     1. CONFIGURACIÓN
  ======================================= */

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

  const canAnimate = () => !reduceMotion.matches

  /* =======================================
     2. EFECTO 3D EN EL LOGO
  ======================================= */

  const identityCard = document.querySelector('.studio-identity-card')

  const identityVisual = document.querySelector('.studio-hero-visual')

  if (identityCard && identityVisual) {
    identityVisual.addEventListener('pointermove', event => {
      if (!canAnimate()) return
      if (event.pointerType === 'touch') return

      const rect = identityCard.getBoundingClientRect()

      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const x = (event.clientX - centerX) / (rect.width / 2)
      const y = (event.clientY - centerY) / (rect.height / 2)

      const rotationY = Math.max(-8, Math.min(8, x * 8))
      const rotationX = Math.max(-8, Math.min(8, -y * 8))

      identityCard.style.transform = `
        rotateX(${rotationX}deg)
        rotateY(${rotationY}deg)
      `
    })

    identityVisual.addEventListener('pointerleave', () => {
      identityCard.style.transform = 'rotateX(0deg) rotateY(0deg)'
    })
  }

  /* =======================================
     3. ANIMACIONES AL HACER SCROLL
  ======================================= */

  const animatedElements = document.querySelectorAll(
    [
      '.studio-about-grid .panel',
      '.studio-service-card',
      '.studio-process-step',
      '.studio-featured-project',
      '.studio-tool',
      '.studio-contact-card'
    ].join(',')
  )

  let revealObserver = null

  if (canAnimate() && 'IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return

          entry.target.classList.add('studio-visible')

          observer.unobserve(entry.target)
        })
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -25px 0px'
      }
    )

    animatedElements.forEach((element, index) => {
      element.classList.add('studio-reveal')

      const delay = (index % 3) * 90

      element.style.setProperty('--studio-delay', `${delay}ms`)

      revealObserver.observe(element)
    })
  }

  reduceMotion.addEventListener('change', event => {
    if (event.matches) {
      animatedElements.forEach(element => {
        element.classList.add('studio-visible')
      })

      if (identityCard) {
        identityCard.style.transform = ''
      }

      revealObserver?.disconnect()
    }
  })

  /* =======================================
     4. INDICADOR DE SECCIÓN ACTIVA
  ======================================= */

  const studioSections = document.querySelectorAll('main section[id]')

  const studioNavigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
  )

  function updateActiveSection () {
    const scrollPosition = window.scrollY + 160

    let activeId = 'studio-inicio'

    studioSections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY

      if (sectionTop <= scrollPosition) {
        activeId = section.id
      }
    })

    studioNavigationLinks.forEach(link => {
      const linkId = link.getAttribute('href')

      link.classList.toggle('studio-nav-active', linkId === `#${activeId}`)
    })
  }

  window.addEventListener('scroll', updateActiveSection, { passive: true })

  updateActiveSection()

  /* =======================================
     5. ENLACES INTERNOS
  ======================================= */

  const internalLinks = document.querySelectorAll('a[href^="#"]')

  internalLinks.forEach(link => {
    link.addEventListener('click', event => {
      const targetId = link.getAttribute('href')

      if (!targetId || targetId === '#') return

      const target = document.querySelector(targetId)

      if (!target) return

      event.preventDefault()

      target.scrollIntoView({
        behavior: canAnimate() ? 'smooth' : 'auto',
        block: 'start'
      })

      history.replaceState(null, '', targetId)
    })
  })

  /* =======================================
     6. AÑO AUTOMÁTICO DEL FOOTER
  ======================================= */

  const year = document.getElementById('year')

  if (year) {
    year.textContent = new Date().getFullYear()
  }

  /* =======================================
     7. CONFIRMACIÓN
  ======================================= */

  console.log('Lucila Studio cargado correctamente.')
})
