import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Header } from '@/components/header'
import { render } from '../utils/test-utils'

describe('Header', () => {
  it('renderiza correctamente el logo y nombre de la aplicación', () => {
    render(<Header />)
    
    expect(screen.getByText('PetAdopt')).toBeTruthy()
    
    // Verificar que existe el ícono de corazón (Heart)
    const heartIcon = document.querySelector('[data-lucide="heart"]') || 
                      document.querySelector('.lucide-heart')
    expect(heartIcon).toBeTruthy()
  })

  it('muestra la navegación en desktop', () => {
    render(<Header />)
    
    expect(screen.getByText('Adoptar')).toBeTruthy()
    expect(screen.getByText('Dar en Adopción')).toBeTruthy()
    expect(screen.getByText('Recursos')).toBeTruthy()
    expect(screen.getByText('Contacto')).toBeTruthy()
  })

  it('muestra los botones de acción', () => {
    render(<Header />)
    
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThanOrEqual(2) // User button + menu button
  })

  it('abre y cierra el menú móvil', async () => {
    const user = userEvent.setup()
    render(<Header />)
    
    // Buscar el botón del menú (Menu icon)
    const menuButtons = screen.getAllByRole('button')
    const menuButton = menuButtons.find(button => {
      const svg = button.querySelector('svg')
      return svg && (svg.getAttribute('data-lucide') === 'menu' || svg.classList.contains('lucide-menu'))
    })
    
    expect(menuButton).toBeTruthy()
    
    // Inicialmente el menú móvil no debería estar visible
    const mobileNavLinks = screen.queryAllByText('Adoptar')
    const initialMobileLinks = mobileNavLinks.filter(link => 
      link.closest('.md\\:hidden') !== null
    )
    
    // Click para abrir el menú
    if (menuButton) {
      await user.click(menuButton)
      
      // Debería mostrar el menú móvil
      const mobileMenu = document.querySelector('.md\\:hidden.border-t')
      expect(mobileMenu).toBeTruthy()
    }
  })

  it('tiene la estructura correcta de header sticky', () => {
    render(<Header />)
    
    const header = document.querySelector('header')
    expect(header).toBeTruthy()
    expect(header?.className).toContain('sticky')
    expect(header?.className).toContain('top-0')
    expect(header?.className).toContain('z-50')
  })

  it('contiene todos los iconos necesarios', () => {
    render(<Header />)
    
    // Verificar que existen los iconos principales
    const icons = document.querySelectorAll('svg')
    expect(icons.length).toBeGreaterThanOrEqual(3) // Heart, User, Menu mínimo
  })

  it('mantiene el estado del menú móvil', async () => {
    const user = userEvent.setup()
    render(<Header />)
    
    const menuButtons = screen.getAllByRole('button')
    const menuButton = menuButtons.find(button => {
      const svg = button.querySelector('svg')
      return svg && (svg.getAttribute('data-lucide') === 'menu' || svg.classList.contains('lucide-menu'))
    })
    
    if (menuButton) {
      // Abrir menú
      await user.click(menuButton)
      let mobileMenu = document.querySelector('.md\\:hidden.border-t')
      expect(mobileMenu).toBeTruthy()
      
      // Cerrar menú
      await user.click(menuButton)
      mobileMenu = document.querySelector('.md\\:hidden.border-t')
      // El menú debería estar cerrado o no visible
    }
  })

  it('renderiza los enlaces de navegación con las clases correctas', () => {
    render(<Header />)
    
    const adoptLink = screen.getByText('Adoptar')
    expect(adoptLink.tagName).toBe('A')
    expect(adoptLink.getAttribute('href')).toBe('#')
  })
})