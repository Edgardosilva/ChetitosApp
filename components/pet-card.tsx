"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, MapPin, Calendar, Ruler, Shield, Scissors } from "lucide-react"
import { PetModal } from "@/components/pet-modal"
import { Pet } from "./pet-grid"

interface PetCardProps {
  pet: Pet
}

export function PetCard({ pet }: PetCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <Card className="group overflow-hidden border-orange-200 dark:border-orange-800/50 hover:shadow-xl hover:shadow-orange-100 dark:hover:shadow-orange-950/50 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 dark:hover:border-orange-700">
        <div className="relative overflow-hidden">
          <img
            src={pet.imagen || "/placeholder.svg"}
            alt={pet.nombre}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <Button
            variant="ghost"
            size="icon"
            className={`absolute top-2 right-2 backdrop-blur-sm ${
              isFavorite 
                ? "bg-orange-500/90 hover:bg-orange-600 text-white" 
                : "bg-white/80 dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-900 text-orange-600 dark:text-orange-400"
            }`}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
          </Button>
          <div className="absolute bottom-2 left-2 flex gap-2">
            <Badge className="bg-orange-500/90 hover:bg-orange-600 text-white border-0 shadow-sm">
              {pet.tipo}
            </Badge>
            <Badge className="bg-white/90 dark:bg-slate-900/90 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800 shadow-sm">
              {pet.estado}
            </Badge>
          </div>
        </div>

        <CardContent className="p-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{pet.nombre}</h3>
              <Badge variant="outline" className="text-xs border-orange-300 text-orange-600 dark:border-orange-700 dark:text-orange-400">
                {pet.genero}
              </Badge>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400">{pet.region}</p>

            <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3 text-orange-500" />
                {pet.edad}
              </div>
            </div>

            <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="h-3 w-3 text-orange-500" />
              {pet.region}
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0 gap-2">
          <Button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white" onClick={() => setShowModal(true)}>
            Ver Detalles
          </Button>
          <Button variant="outline" className="flex-1 border-orange-300 text-orange-600 hover:bg-orange-50 hover:text-orange-700 dark:border-orange-700 dark:text-orange-400 dark:hover:bg-orange-950/30">
            Contactar
          </Button>
        </CardFooter>
      </Card>

      <PetModal pet={pet} isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  )
}
