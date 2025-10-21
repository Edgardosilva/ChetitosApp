import { render, RenderOptions } from '@testing-library/react'
import { ReactElement, ReactNode } from 'react'

// Mock de Next.js Image
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    return <img {...props} />
  },
}))

// Mock de Next.js router
jest.mock('next/router', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      pathname: '/',
      query: {},
      asPath: '/',
    }
  },
}))

// Custom render function sin providers problemáticos
const AllTheProviders = ({ children }: { children: ReactNode }) => {
  return <div data-testid="test-wrapper">{children}</div>
}

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options })

export * from '@testing-library/react'
export { customRender as render }

// Datos de prueba para mascotas
export const mockPet = {
  id: 1,
  nombre: 'Luna',
  tipo: 'Perro',
  color: 'Negro',
  edad: '2 años',
  estado: 'Disponible',
  genero: 'Hembra',
  desc_fisica: 'Perro de tamaño mediano, pelaje negro brillante',
  desc_personalidad: 'Juguetona, cariñosa y muy activa',
  imagen: '/test-image.jpg',
  region: 'Metropolitana',
  comuna: 'Santiago'
}

export const mockPets = [
  mockPet,
  {
    id: 2,
    nombre: 'Max',
    tipo: 'Gato',
    color: 'Naranja',
    edad: '1 año',
    estado: 'Disponible',
    genero: 'Macho',
    desc_fisica: 'Gato siamés con ojos azules',
    desc_personalidad: 'Tranquilo y cariñoso',
    imagen: '/test-image-2.jpg',
    region: 'Valparaíso',
    comuna: 'Viña del Mar'
  }
]