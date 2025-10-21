"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Heart, MapPin, Calendar, Ruler, Shield, Scissors, Phone, Mail, MessageCircle } from "lucide-react"
import { Pet } from "./pet-grid"


interface PetModalProps {
  pet: Pet
  isOpen: boolean
  onClose: () => void
}


function stripHtml(html: string) {
  return html.replace(/<[^>]+>/g, "").trim()
}


export function PetModal({ pet, isOpen, onClose }: PetModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto border-orange-200 dark:border-orange-800">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            Conoce a {pet.nombre}
            <Heart className="h-6 w-6 text-orange-500" />
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative rounded-xl overflow-hidden shadow-lg">
            <img src={pet.imagen || "/placeholder.svg"} alt={pet.nombre} className="w-full h-64 object-cover" />
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge className="bg-orange-500 hover:bg-orange-600 text-white border-0 shadow-md">{pet.tipo}</Badge>
              <Badge className="bg-white/95 dark:bg-slate-900/95 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800 shadow-md">{pet.estado}</Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg">
              <Calendar className="h-5 w-5 mx-auto mb-2 text-orange-600 dark:text-orange-400" />
              <p className="text-sm font-medium text-slate-900 dark:text-white">{pet.edad}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Edad</p>
            </div>
            <div className="text-center p-4 bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg">
              <MapPin className="h-5 w-5 mx-auto mb-2 text-orange-600 dark:text-orange-400" />
              <p className="text-sm font-medium text-slate-900 dark:text-white">{pet.region}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Ubicación</p>
            </div>
            <div className="text-center p-4 bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg">
              <Heart className="h-5 w-5 mx-auto mb-2 text-orange-600 dark:text-orange-400" />
              <p className="text-sm font-medium text-slate-900 dark:text-white">{pet.genero}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Género</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 text-orange-600 dark:text-orange-400 flex items-center gap-2">
              Sobre {pet.nombre}
            </h3>
            <ul className="space-y-2">
              <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {stripHtml(pet.desc_fisica)}
              </li>
              <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {stripHtml(pet.desc_personalidad)}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2 text-orange-600 dark:text-orange-400">Raza</h3>
            <p className="text-slate-700 dark:text-slate-300">{pet.tipo}</p>
          </div>

          <Separator className="bg-orange-200 dark:bg-orange-800" />

          <div className="space-y-4 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20 p-6 rounded-xl border border-orange-200 dark:border-orange-800">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Heart className="h-5 w-5 text-orange-500 fill-orange-500" />
              ¿Interesado en adoptar a {pet.nombre}?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Ponte en contacto con nosotros para conocer más sobre el proceso de adopción y programar una visita.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white shadow-md hover:shadow-lg transition-all">
                <Phone className="h-4 w-4" />
                Llamar
              </Button>
              <Button variant="outline" className="flex items-center gap-2 border-orange-300 text-orange-600 hover:bg-orange-500 hover:text-white hover:border-orange-500 dark:border-orange-700 dark:text-orange-400 dark:hover:bg-orange-600 transition-all">
                <Mail className="h-4 w-4" />
                Email
              </Button>
              <Button variant="outline" className="flex items-center gap-2 border-orange-300 text-orange-600 hover:bg-orange-500 hover:text-white hover:border-orange-500 dark:border-orange-700 dark:text-orange-400 dark:hover:bg-orange-600 transition-all">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
