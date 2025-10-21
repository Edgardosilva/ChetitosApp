import { Button } from "@/components/ui/button"
import { Heart, Search, PawPrint } from "lucide-react"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 dark:from-orange-950/20 dark:via-amber-950/20 dark:to-orange-900/20 py-20 md:py-32 overflow-hidden">
      {/* Decoración de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <PawPrint className="absolute top-20 left-10 h-32 w-32 text-orange-200/30 dark:text-orange-800/20 rotate-12" />
        <PawPrint className="absolute bottom-20 right-20 h-40 w-40 text-orange-200/20 dark:text-orange-800/10 -rotate-12" />
        <Heart className="absolute top-40 right-40 h-24 w-24 text-orange-300/20 dark:text-orange-700/10 animate-pulse" />
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 text-balance">
            Encuentra tu{" "}
            <span className="text-orange-600 dark:text-orange-400 relative inline-block">
              compañero perfecto
              <Heart className="absolute -top-2 -right-8 h-8 w-8 text-orange-500 fill-orange-500 animate-pulse" />
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-8 text-pretty max-w-2xl mx-auto">
            Miles de mascotas esperan un hogar lleno de amor. Conecta con tu nueva familia peluda y cambia dos vidas
            para siempre.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl transition-all">
              <Search className="mr-2 h-5 w-5" />
              Buscar Mascotas
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white dark:border-orange-400 dark:text-orange-400 dark:hover:bg-orange-500 transition-all">
              <Heart className="mr-2 h-5 w-5" />
              Dar en Adopción
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
