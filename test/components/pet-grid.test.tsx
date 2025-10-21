import { render, screen, waitFor } from '@testing-library/react'
import { PetGrid } from '@/components/pet-grid'

// Mock de fetch global
global.fetch = jest.fn()

// Mock del componente PetCard
jest.mock('@/components/pet-card', () => ({
  PetCard: ({ pet }: any) => (
    <div data-testid={`pet-card-${pet.id}`}>
      <h3>{pet.nombre}</h3>
      <p>{pet.tipo}</p>
    </div>
  )
}))

const mockApiResponse = {
  data: [
    {
      id: 1,
      nombre: 'Luna',
      tipo: 'Perro',
      color: 'Negro',
      edad: '2 años',
      estado: 'Disponible',
      genero: 'Hembra',
      desc_fisica: 'Perro de tamaño mediano',
      desc_personalidad: 'Juguetona y cariñosa',
      imagen: '/test-image.jpg',
      region: 'Metropolitana',
      comuna: 'Santiago'
    },
    {
      id: 2,
      nombre: 'Max',
      tipo: 'Gato',
      color: 'Naranja',
      edad: '1 año',
      estado: 'Disponible',
      genero: 'Macho',
      desc_fisica: 'Gato siamés',
      desc_personalidad: 'Tranquilo',
      imagen: '/test-image-2.jpg',
      region: 'Valparaíso',
      comuna: 'Viña del Mar'
    }
  ]
}

describe('PetGrid', () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear()
  })

  it('renderiza correctamente cuando hay mascotas disponibles', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockApiResponse
    })

    render(await PetGrid())

    expect(screen.getByText('Mascotas Disponibles')).toBeTruthy()
    expect(screen.getByText('2 mascotas encontradas')).toBeTruthy()
  })

  it('renderiza las tarjetas de mascotas correctamente', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockApiResponse
    })

    render(await PetGrid())

    await waitFor(() => {
      expect(screen.getByTestId('pet-card-1')).toBeTruthy()
      expect(screen.getByTestId('pet-card-2')).toBeTruthy()
    })

    expect(screen.getByText('Luna')).toBeTruthy()
    expect(screen.getByText('Max')).toBeTruthy()
  })

  it('muestra mensaje cuando no hay mascotas', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: [] })
    })

    render(await PetGrid())

    expect(screen.getByText('0 mascotas encontradas')).toBeTruthy()
    expect(screen.getByText('No se encontraron mascotas.')).toBeTruthy()
  })

  it('realiza la llamada a la API correctamente', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockApiResponse
    })

    render(await PetGrid())

    expect(fetch).toHaveBeenCalledWith('https://huachitos.cl/api/animales', {
      cache: 'no-store'
    })
  })

  it('usa el layout de grid correcto', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockApiResponse
    })

    const { container } = render(await PetGrid())

    const gridContainer = container.querySelector('.grid')
    expect(gridContainer).toBeTruthy()
    expect(gridContainer?.className).toContain('grid-cols-1')
    expect(gridContainer?.className).toContain('md:grid-cols-2')
    expect(gridContainer?.className).toContain('lg:grid-cols-3')
  })
})