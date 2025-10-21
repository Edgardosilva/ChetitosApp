import { cn } from '@/lib/utils'

describe('Utils', () => {
  describe('cn function', () => {
    it('combina clases de CSS correctamente', () => {
      const result = cn('px-4', 'py-2', 'bg-blue-500')
      expect(result).toBe('px-4 py-2 bg-blue-500')
    })

    it('maneja clases condicionales', () => {
      const isActive = true
      const result = cn('base-class', isActive && 'active-class')
      expect(result).toBe('base-class active-class')
    })

    it('maneja clases condicionales falsas', () => {
      const isActive = false
      const result = cn('base-class', isActive && 'active-class')
      expect(result).toBe('base-class')
    })

    it('resuelve conflictos de Tailwind correctamente', () => {
      const result = cn('px-4 px-8', 'py-2 py-4')
      // twMerge debería resolver conflictos manteniendo las últimas clases
      expect(result).toBe('px-8 py-4')
    })

    it('maneja objetos de clases', () => {
      const result = cn({
        'base-class': true,
        'conditional-class': true,
        'false-class': false
      })
      expect(result).toBe('base-class conditional-class')
    })

    it('maneja arrays de clases', () => {
      const result = cn(['class1', 'class2'], 'class3')
      expect(result).toBe('class1 class2 class3')
    })

    it('maneja valores undefined y null', () => {
      const result = cn('base-class', undefined, null, 'another-class')
      expect(result).toBe('base-class another-class')
    })

    it('maneja strings vacíos', () => {
      const result = cn('base-class', '', 'another-class')
      expect(result).toBe('base-class another-class')
    })

    it('funciona sin argumentos', () => {
      const result = cn()
      expect(result).toBe('')
    })

    it('maneja clases de Tailwind duplicadas con diferentes valores', () => {
      const result = cn('text-blue-500 text-red-500')
      // twMerge debería mantener solo la última clase de color
      expect(result).toBe('text-red-500')
    })

    it('preserva clases que no están en conflicto', () => {
      const result = cn('px-4 text-blue-500', 'py-2 bg-white')
      expect(result).toBe('px-4 text-blue-500 py-2 bg-white')
    })

    it('maneja combinaciones complejas', () => {
      const isHovered = true
      
      // Test con variant 'primary'
      const primaryResult = cn(
        'base-button',
        {
          'hover:bg-gray-100': isHovered,
          'bg-blue-500': true,
          'bg-gray-500': false,
        },
        'px-8 py-4'
      )
      
      expect(primaryResult).toContain('base-button')
      expect(primaryResult).toContain('hover:bg-gray-100')
      expect(primaryResult).toContain('bg-blue-500')
      expect(primaryResult).toContain('px-8 py-4')
      expect(primaryResult).not.toContain('bg-gray-500')
      expect(primaryResult).not.toContain('px-2 py-1')
    })

    it('maneja variantes dinámicas', () => {
      // Test que demuestra uso dinámico de variantes
      const getButtonClasses = (variant: 'primary' | 'secondary', size: 'lg' | 'sm') => {
        return cn(
          'base-button',
          {
            'bg-blue-500': variant === 'primary',
            'bg-gray-500': variant === 'secondary',
          },
          {
            'px-8 py-4': size === 'lg',
            'px-2 py-1': size === 'sm',
          }
        )
      }

      const primaryLarge = getButtonClasses('primary', 'lg')
      const secondarySmall = getButtonClasses('secondary', 'sm')
      
      expect(primaryLarge).toContain('base-button')
      expect(primaryLarge).toContain('bg-blue-500')
      expect(primaryLarge).toContain('px-8 py-4')
      expect(primaryLarge).not.toContain('bg-gray-500')
      
      expect(secondarySmall).toContain('base-button')
      expect(secondarySmall).toContain('bg-gray-500')
      expect(secondarySmall).toContain('px-2 py-1')
      expect(secondarySmall).not.toContain('bg-blue-500')
      
    })
  })
})