import { screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchFilters } from '@/components/search-filters'
import { render } from '../utils/test-utils'

describe('SearchFilters', () => {
  it('renderiza correctamente los elementos principales', () => {
    render(<SearchFilters />)
    
    // Input de búsqueda
    const searchInput = screen.getByPlaceholderText('Buscar por nombre, raza o características...')
    expect(searchInput).toBeTruthy()
    
    // Botón de filtros avanzados
    const advancedFiltersButton = screen.getByText('Filtros Avanzados')
    expect(advancedFiltersButton).toBeTruthy()
    
    // Select de tipo de animal
    const typeSelect = screen.getByText('Tipo de Animal')
    expect(typeSelect).toBeTruthy()
  })

  it('permite escribir en el input de búsqueda', async () => {
    const user = userEvent.setup()
    render(<SearchFilters />)
    
    const searchInput = screen.getByPlaceholderText('Buscar por nombre, raza o características...')
    
    await user.type(searchInput, 'Luna')
    expect((searchInput as HTMLInputElement).value).toBe('Luna')
  })

  it('muestra el ícono de búsqueda', () => {
    render(<SearchFilters />)
    
    // Verificar que existe el ícono de búsqueda (lucide-react Search icon)
    const searchIcon = document.querySelector('[data-lucide="search"]') || 
                      document.querySelector('.lucide-search')
    expect(searchIcon).toBeTruthy()
  })

  it('muestra el ícono de filtros en el botón', () => {
    render(<SearchFilters />)
    
    // Verificar que existe el ícono de filtros
    const filterIcon = document.querySelector('[data-lucide="filter"]') || 
                       document.querySelector('.lucide-filter')
    expect(filterIcon).toBeTruthy()
  })

  it('tiene todos los selectores de filtros', () => {
    render(<SearchFilters />)
    
    // Verificar que existen los selectores
    expect(screen.getByText('Tipo de Animal')).toBeTruthy()
    expect(screen.getByText('Edad')).toBeTruthy()
    expect(screen.getByText('Tamaño')).toBeTruthy()
    expect(screen.getByText('Ubicación')).toBeTruthy()
  })

  it('mantiene el estado del input de búsqueda', async () => {
    const user = userEvent.setup()
    render(<SearchFilters />)
    
    const searchInput = screen.getByPlaceholderText('Buscar por nombre, raza o características...')
    
    // Escribir texto
    await user.type(searchInput, 'Gato')
    expect((searchInput as HTMLInputElement).value).toBe('Gato')
    
    // Limpiar y escribir nuevo texto
    await user.clear(searchInput)
    await user.type(searchInput, 'Perro')
    expect((searchInput as HTMLInputElement).value).toBe('Perro')
  })

  it('renderiza el botón de filtros avanzados con los estilos correctos', () => {
    render(<SearchFilters />)
    
    const advancedFiltersButton = screen.getByText('Filtros Avanzados')
    expect(advancedFiltersButton.tagName).toBe('BUTTON')
  })
})