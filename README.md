# 🐾 Chetitos - Plataforma de Adopción de Mascotas

> **⚠️ Aplicación en Construcción** - Este proyecto está actualmente en desarrollo activo. Algunas funcionalidades pueden estar incompletas o en proceso de implementación.

## 📋 Descripción

Chetitos es una plataforma moderna y amigable para facilitar la adopción de mascotas. Conectamos a animales que necesitan un hogar con familias que desean adoptarlos, haciendo del proceso de adopción una experiencia simple, transparente y emotiva.

## ✨ Características (En Desarrollo)

- 🔍 **Búsqueda Avanzada**: Encuentra tu mascota ideal filtrando por tipo, edad, tamaño y ubicación
- 💝 **Sistema de Favoritos**: Guarda las mascotas que más te gustan
- 📱 **Diseño Responsivo**: Experiencia optimizada para móviles, tablets y desktop
- 🌓 **Modo Oscuro**: Soporte completo para tema claro y oscuro
- 📸 **Galería de Mascotas**: Visualiza fotos detalladas de cada animal
- 📞 **Contacto Directo**: Comunícate fácilmente con los refugios y adoptantes

## 🛠️ Stack Tecnológico

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/)
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
- **Componentes UI**: [Radix UI](https://www.radix-ui.com/)
- **Iconos**: [Lucide Icons](https://lucide.dev/)
- **Testing**: [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/react)
- **Gestor de Paquetes**: [pnpm](https://pnpm.io/)

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js 18.x o superior
- pnpm 8.x o superior

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/pet-adoption-app.git
   cd pet-adoption-app
   ```

2. **Instalar dependencias**
   ```bash
   pnpm install
   ```

3. **Ejecutar el servidor de desarrollo**
   ```bash
   pnpm dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 📜 Scripts Disponibles

```bash
# Desarrollo
pnpm dev          # Inicia el servidor de desarrollo

# Producción
pnpm build        # Construye la aplicación para producción
pnpm start        # Inicia el servidor de producción

# Testing
pnpm test         # Ejecuta los tests
pnpm test:watch   # Ejecuta los tests en modo watch
pnpm test:coverage # Genera reporte de cobertura

# Linting
pnpm lint         # Ejecuta el linter
```

## 🧪 Testing

El proyecto cuenta con una suite de tests unitarios para componentes críticos:

```bash
pnpm test
```

**Cobertura actual:**
- ✅ Header Component (100%)
- ✅ Hero Component (100%)
- ✅ Pet Card Component (~92%)
- ✅ Pet Grid Component (100%)
- ✅ Search Filters Component
- ✅ Utilidades (100%)

## 📁 Estructura del Proyecto

```
pet-adoption-app/
├── app/                    # App Router de Next.js
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página de inicio
│   └── globals.css        # Estilos globales
├── components/            # Componentes React
│   ├── ui/               # Componentes UI reutilizables
│   ├── header.tsx        # Barra de navegación
│   ├── hero.tsx          # Sección hero
│   ├── pet-card.tsx      # Tarjeta de mascota
│   ├── pet-grid.tsx      # Grid de mascotas
│   ├── pet-modal.tsx     # Modal de detalles
│   └── search-filters.tsx # Filtros de búsqueda
├── hooks/                 # Custom React hooks
├── lib/                   # Utilidades y helpers
├── public/                # Archivos estáticos
├── test/                  # Tests unitarios
└── styles/                # Estilos adicionales
```

## 🎨 Diseño y Branding

La aplicación utiliza una paleta de colores cálida basada en tonos naranja y ámbar, reflejando la energía y calidez del logo de Chetitos:

- **Color Principal**: Orange (`#FF7F50` - OKLCH)
- **Color Secundario**: Amber
- **Soporte**: Modo claro y oscuro completo

## 🚧 Roadmap

### En Progreso
- [ ] Sistema de autenticación de usuarios
- [ ] Panel de administración para refugios
- [ ] Base de datos y backend API
- [ ] Sistema de mensajería interno
- [ ] Proceso de solicitud de adopción

### Futuras Características
- [ ] Sistema de notificaciones
- [ ] Integración con redes sociales
- [ ] Historial de adopciones
- [ ] Blog y recursos sobre cuidado de mascotas
- [ ] Localización y mapas
- [ ] Sistema de donaciones

## 🤝 Contribuciones

Este proyecto está en desarrollo activo. Las contribuciones, issues y sugerencias son bienvenidas.

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Notas de Desarrollo

- **Estado**: 🚧 En construcción activa
- **Última actualización**: Octubre 2025
- **Versión**: 0.1.0 (Pre-alpha)

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Edgardo Silva**

---

<div align="center">
  <p>Hecho con ❤️ y 🐾 para ayudar a las mascotas a encontrar su hogar perfecto</p>
  <p><strong>⚠️ Proyecto en Desarrollo Activo</strong></p>
</div>
