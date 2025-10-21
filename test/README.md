# Tests

Esta carpeta contiene las pruebas unitarias para la aplicación de adopción de mascotas.

## Estructura

```
test/
├── components/          # Tests para componentes React
│   ├── header.test.tsx
│   ├── hero.test.tsx
│   ├── pet-card.test.tsx
│   ├── pet-grid.test.tsx
│   └── search-filters.test.tsx
├── utils/              # Tests para utilidades
│   ├── test-utils.tsx  # Utilidades de testing
│   └── utils.test.ts   # Tests para lib/utils.ts
└── README.md
```

## Configuración

### Librerías instaladas

- **Jest**: Framework de testing
- **@testing-library/react**: Utilidades para testing de componentes React
- **@testing-library/jest-dom**: Matchers adicionales para Jest
- **@testing-library/user-event**: Simulación de eventos de usuario
- **ts-jest**: Soporte para TypeScript en Jest

### Archivos de configuración

- `jest.config.js`: Configuración principal de Jest
- `jest.setup.ts`: Setup global para tests (incluye jest-dom matchers)

## Ejecutar tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Ejecutar tests con coverage
npm run test:coverage
```

## Tests implementados

### Componentes

#### PetCard (`test/components/pet-card.test.tsx`)
- ✅ Renderiza información de la mascota
- ✅ Muestra imagen con fallback
- ✅ Maneja botón de favoritos
- ✅ Abre y cierra modal
- ✅ Muestra botones de acción

#### Hero (`test/components/hero.test.tsx`)
- ✅ Renderiza título y descripción
- ✅ Muestra botones de acción
- ✅ Contiene iconos correctos
- ✅ Aplica clases CSS correctas

#### Header (`test/components/header.test.tsx`)
- ✅ Renderiza logo y navegación
- ✅ Maneja menú móvil
- ✅ Muestra botones de acción
- ✅ Estructura sticky correcta

#### SearchFilters (`test/components/search-filters.test.tsx`)
- ✅ Renderiza input de búsqueda
- ✅ Muestra selectores de filtros
- ✅ Maneja estado del input
- ✅ Contiene iconos correctos

#### PetGrid (`test/components/pet-grid.test.tsx`)
- ✅ Renderiza lista de mascotas
- ✅ Maneja API calls
- ✅ Muestra mensaje sin mascotas
- ✅ Layout de grid responsive

### Utilidades

#### Utils (`test/utils/utils.test.ts`)
- ✅ Función `cn` combina clases CSS
- ✅ Maneja clases condicionales
- ✅ Resuelve conflictos de Tailwind
- ✅ Maneja diferentes tipos de input

## Utilidades de Testing

El archivo `test/utils/test-utils.tsx` contiene:

- Render wrapper con providers (ThemeProvider)
- Mocks de Next.js (Image, router)
- Datos de prueba (mockPet, mockPets)
- Re-exportación de testing-library utilities

## Patrones de Testing

### Mocking de componentes
```tsx
jest.mock('@/components/pet-modal', () => ({
  PetModal: ({ pet, isOpen, onClose }: any) => (
    isOpen ? <div data-testid="pet-modal">Mock Modal</div> : null
  )
}))
```

### Testing de interacciones de usuario
```tsx
const user = userEvent.setup()
await user.click(button)
```

### Testing de API calls
```tsx
global.fetch = jest.fn()
(fetch as jest.Mock).mockResolvedValueOnce({
  ok: true,
  json: async () => mockData
})
```

### Assertions
```tsx
// Elementos en el DOM
expect(screen.getByText('Text')).toBeTruthy()

// Atributos
expect(element.getAttribute('src')).toBe('/image.jpg')

// Clases CSS
expect(element.className).toContain('expected-class')
```

## Resultados de Testing

### Coverage Report
```
Test Suites: 6 passed, 6 total
Tests:       47 passed, 47 total

----------------------|---------|----------|---------|---------|
File                  | % Stmts | % Branch | % Funcs | % Lines |
----------------------|---------|----------|---------|---------|
All files             |    9.02 |     4.95 |    7.09 |    9.58 |
 components           |   63.93 |    53.84 |   41.66 |      65 |
  header.tsx          |     100 |      100 |     100 |     100 |
  hero.tsx            |     100 |      100 |     100 |     100 |
  pet-card.tsx        |   91.66 |    66.66 |      75 |   91.66 |
  pet-grid.tsx        |     100 |      100 |     100 |     100 |
  search-filters.tsx  |   52.17 |    33.33 |   16.66 |   54.54 |
----------------------|---------|----------|---------|---------|
```

### Componentes con Cobertura Completa
- **Header**: 100% de cobertura en todas las métricas
- **Hero**: 100% de cobertura en todas las métricas  
- **PetGrid**: 100% de cobertura en todas las métricas
- **PetCard**: 91.66% de cobertura de statements

### Scripts Disponibles
- `npm test` - Ejecutar todos los tests
- `npm run test:watch` - Ejecutar tests en modo watch
- `npm run test:coverage` - Ejecutar tests con reporte de cobertura

## Mejoras futuras

- [ ] Tests de integración end-to-end
- [ ] Tests de accesibilidad  
- [ ] Tests de performance
- [ ] Snapshots testing
- [ ] Visual regression testing
- [ ] Tests para hooks personalizados
- [ ] Tests para páginas de Next.js
- [ ] Mejorar cobertura de SearchFilters
- [ ] Tests para PetModal
- [ ] Tests para ThemeProvider