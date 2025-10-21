import { PetCard } from "@/components/pet-card"

export type Pet = {
  id: number
  nombre: string
  tipo: string
  color: string
  edad: string
  estado: string
  genero: string
  desc_fisica: string
  desc_personalidad: string
  imagen: string
  region: string
  comuna: string
}

const API_URL = "https://huachitos.cl/api/animales"

export async function PetGrid() {
  
  const res = await fetch(API_URL, { cache: "no-store" })
  const data = await res.json()

  const pets: Pet[] = data.data

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Mascotas en adopción</h2>
        <p className="text-muted-foreground">{pets.length} mascotas encontradas</p>
      </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pets.length > 0 
            ? pets.map((pet) => (
                <PetCard key={pet.id} pet={pet} />
              ))
            : <p>No se encontraron mascotas.</p>
          }
        </div>
    </div>
  )
}
