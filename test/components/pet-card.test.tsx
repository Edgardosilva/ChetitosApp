import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PetCard } from '@/components/pet-card'
import { render, mockPet } from '../utils/test-utils'

// Mock del PetModal
jest.mock('@/components/pet-modal', () => ({
  PetModal: ({ pet, isOpen, onClose }: any) => (
    isOpen ? (
      <div data-testid="pet-modal">
        <h2>{pet.nombre} Modal</h2>
        <button onClick={onClose}>Cerrar</button>
      </div>
    ) : null
  )
}))

describe('PetCard', () => {
  it('renderiza correctamente la información de la mascota', () => {
    render(<PetCard pet={mockPet} />)
    
    expect(screen.getByText('Luna')).toBeTruthy()
    expect(screen.getByText('Perro')).toBeTruthy()
    expect(screen.getByText('Disponible')).toBeTruthy()
    expect(screen.getByText('Hembra')).toBeTruthy()
    expect(screen.getByText('2 años')).toBeTruthy()
    expect(screen.getAllByText('Metropolitana')).toHaveLength(2) // Aparece dos veces en el componente
  })

  it('muestra la imagen de la mascota', () => {
    render(<PetCard pet={mockPet} />)
    
    const image = screen.getByAltText('Luna')
    expect(image).toBeTruthy()
    expect(image.getAttribute('src')).toBe('/test-image.jpg')
  })

  it('tiene botón de favoritos', () => {
    render(<PetCard pet={mockPet} />)
    
    const favoriteButtons = screen.getAllByRole('button')
    expect(favoriteButtons.length).toBeGreaterThan(0)
  })

  it('abre el modal al hacer click en "Ver Detalles"', async () => {
    const user = userEvent.setup()
    render(<PetCard pet={mockPet} />)
    
    const detailsButton = screen.getByText('Ver Detalles')
    expect(detailsButton).toBeTruthy()
    
    await user.click(detailsButton)
    
    await waitFor(() => {
      expect(screen.getByTestId('pet-modal')).toBeTruthy()
      expect(screen.getByText('Luna Modal')).toBeTruthy()
    })
  })

  it('cierra el modal correctamente', async () => {
    const user = userEvent.setup()
    render(<PetCard pet={mockPet} />)
    
    // Abrir modal
    const detailsButton = screen.getByText('Ver Detalles')
    await user.click(detailsButton)
    
    await waitFor(() => {
      expect(screen.getByTestId('pet-modal')).toBeTruthy()
    })
    
    // Cerrar modal
    const closeButton = screen.getByText('Cerrar')
    await user.click(closeButton)
    
    await waitFor(() => {
      expect(screen.queryByTestId('pet-modal')).toBeNull()
    })
  })

  it('muestra los botones de acción', () => {
    render(<PetCard pet={mockPet} />)
    
    expect(screen.getByText('Ver Detalles')).toBeTruthy()
    expect(screen.getByText('Contactar')).toBeTruthy()
  })

  it('maneja mascota sin imagen correctamente', () => {
    const petWithoutImage = { ...mockPet, imagen: '' }
    render(<PetCard pet={petWithoutImage} />)
    
    const image = screen.getByAltText('Luna')
    expect(image.getAttribute('src')).toBe('/placeholder.svg')
  })
})