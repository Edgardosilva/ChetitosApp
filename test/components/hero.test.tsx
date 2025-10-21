import { screen } from '@testing-library/react'
import { Hero } from '@/components/hero'
import { render } from '../utils/test-utils'

describe('Hero', () => {
  it('renderiza correctamente el título principal', () => {
    render(<Hero />)
    
    expect(screen.getByText('Encuentra tu')).toBeTruthy()
    expect(screen.getByText('compañero perfecto')).toBeTruthy()
  })

  it('muestra el texto descriptivo', () => {
    render(<Hero />)
    
    const description = screen.getByText(/Miles de mascotas esperan un hogar lleno de amor/)
    expect(description).toBeTruthy()
  })

  it('renderiza los botones de acción', () => {
    render(<Hero />)
    
    const searchButton = screen.getByText('Buscar Mascotas')
    const adoptionButton = screen.getByText('Dar en Adopción')
    
    expect(searchButton).toBeTruthy()
    expect(adoptionButton).toBeTruthy()
    expect(searchButton.tagName).toBe('BUTTON')
    expect(adoptionButton.tagName).toBe('BUTTON')
  })

  it('muestra los iconos correctos', () => {
    render(<Hero />)
    
    // Verificar que existen los iconos de Heart y Search
    const icons = document.querySelectorAll('svg')
    expect(icons.length).toBeGreaterThanOrEqual(2)
  })

  it('aplica las clases CSS correctas al contenedor principal', () => {
    render(<Hero />)
    
    const heroSection = document.querySelector('section')
    expect(heroSection).toBeTruthy()
    expect(heroSection?.className).toContain('relative')
    expect(heroSection?.className).toContain('bg-gradient-to-br')
  })

  it('tiene estructura de contenedor responsive', () => {
    render(<Hero />)
    
    const container = document.querySelector('.container')
    expect(container).toBeTruthy()
    expect(container?.className).toContain('mx-auto')
    expect(container?.className).toContain('px-4')
    expect(container?.className).toContain('text-center')
  })

  it('renderiza el título con la clase highlight correcta', () => {
    render(<Hero />)
    
    const highlightSpan = document.querySelector('.text-primary')
    expect(highlightSpan).toBeTruthy()
    expect(highlightSpan?.textContent).toContain('compañero perfecto')
  })

  it('tiene botones con iconos', () => {
    render(<Hero />)
    
    const searchButton = screen.getByText('Buscar Mascotas').closest('button')
    const adoptionButton = screen.getByText('Dar en Adopción').closest('button')
    
    expect(searchButton?.querySelector('svg')).toBeTruthy()
    expect(adoptionButton).toBeTruthy()
  })
})