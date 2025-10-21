"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, X } from "lucide-react"

export function SearchFilters() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  const addFilter = (filter: string) => {
    if (!selectedFilters.includes(filter)) {
      setSelectedFilters([...selectedFilters, filter])
    }
  }

  const removeFilter = (filter: string) => {
    setSelectedFilters(selectedFilters.filter((f) => f !== filter))
  }

  return (
    <div className="mb-8 space-y-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-orange-500" />
          <Input
            placeholder="Buscar por nombre, raza o características..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 border-orange-200 focus-visible:ring-orange-500 dark:border-orange-800"
          />
        </div>
        <Button variant="outline" className="md:w-auto border-orange-300 text-orange-600 hover:bg-orange-50 hover:text-orange-700 dark:border-orange-700 dark:text-orange-400 dark:hover:bg-orange-950/30">
          <Filter className="mr-2 h-4 w-4" />
          Filtros Avanzados
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Select onValueChange={(value) => addFilter(`Tipo: ${value}`)}>
          <SelectTrigger>
            <SelectValue placeholder="Tipo de Animal" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="perro">Perro</SelectItem>
            <SelectItem value="gato">Gato</SelectItem>
            <SelectItem value="conejo">Conejo</SelectItem>
            <SelectItem value="ave">Ave</SelectItem>
            <SelectItem value="otro">Otro</SelectItem>
          </SelectContent>
        </Select>

        <Select onValueChange={(value) => addFilter(`Edad: ${value}`)}>
          <SelectTrigger>
            <SelectValue placeholder="Edad" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="cachorro">Cachorro (0-1 año)</SelectItem>
            <SelectItem value="joven">Joven (1-3 años)</SelectItem>
            <SelectItem value="adulto">Adulto (3-7 años)</SelectItem>
            <SelectItem value="senior">Senior (7+ años)</SelectItem>
          </SelectContent>
        </Select>

        <Select onValueChange={(value) => addFilter(`Tamaño: ${value}`)}>
          <SelectTrigger>
            <SelectValue placeholder="Tamaño" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pequeño">Pequeño</SelectItem>
            <SelectItem value="mediano">Mediano</SelectItem>
            <SelectItem value="grande">Grande</SelectItem>
            <SelectItem value="gigante">Gigante</SelectItem>
          </SelectContent>
        </Select>

        <Select onValueChange={(value) => addFilter(`Ubicación: ${value}`)}>
          <SelectTrigger>
            <SelectValue placeholder="Ubicación" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="madrid">Madrid</SelectItem>
            <SelectItem value="barcelona">Barcelona</SelectItem>
            <SelectItem value="valencia">Valencia</SelectItem>
            <SelectItem value="sevilla">Sevilla</SelectItem>
            <SelectItem value="otra">Otra ciudad</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {selectedFilters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-orange-700 dark:text-orange-400 font-medium">Filtros activos:</span>
          {selectedFilters.map((filter) => (
            <Badge key={filter} className="gap-1 bg-orange-100 text-orange-700 hover:bg-orange-200 dark:bg-orange-900/40 dark:text-orange-300 dark:hover:bg-orange-900/60 border-orange-300 dark:border-orange-700">
              {filter}
              <X className="h-3 w-3 cursor-pointer hover:text-orange-900 dark:hover:text-orange-100" onClick={() => removeFilter(filter)} />
            </Badge>
          ))}
          <Button variant="ghost" size="sm" onClick={() => setSelectedFilters([])} className="text-xs text-orange-600 hover:text-orange-700 hover:bg-orange-50 dark:text-orange-400 dark:hover:text-orange-300 dark:hover:bg-orange-950/30">
            Limpiar todo
          </Button>
        </div>
      )}
    </div>
  )
}
