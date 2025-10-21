"use client"

import { Heart, Menu, Search, User, PawPrint } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Image from "next/image"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-orange-200/50 bg-white/95 dark:bg-slate-950/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 dark:supports-[backdrop-filter]:bg-slate-950/80 shadow-sm">
      <div className="container mx-auto flex h-18 items-center justify-between px-4">
        {/* Logo mejorado */}
        <a href="/" className="flex items-center gap-3 group py-2">
          <div className="relative">
            <Image 
              src="/chetitosLogo.png" 
              alt="Chetitos" 
              width={140} 
              height={40} 
              className="h-14 rounded-lg w-auto object-contain group-hover:scale-105 transition-transform duration-300" 
              priority
            />
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          <a href="#" className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-lg transition-all">
            Adoptar
          </a>
          <a href="#" className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-lg transition-all">
            Dar en Adopción
          </a>
          <a href="#" className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-lg transition-all">
            Recursos
          </a>
          <a href="#" className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-lg transition-all">
            Contacto
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="hidden md:flex hover:bg-orange-50 hover:text-orange-600 dark:hover:bg-orange-950/30 dark:hover:text-orange-400">
            <Search className="h-5 w-5" />
          </Button>
          <Button size="sm" className="hidden md:flex bg-orange-500 hover:bg-orange-600 text-white shadow-sm">
            <Heart className="h-4 w-4 mr-2" />
            Favoritos
          </Button>
          <Button variant="outline" size="icon" className="border-orange-200 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-300 dark:border-orange-800 dark:hover:bg-orange-950/30">
            <User className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden hover:bg-orange-50 hover:text-orange-600 dark:hover:bg-orange-950/30" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-orange-200/50 bg-white dark:bg-slate-950">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
            <a href="#" className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-lg transition-all">
              <PawPrint className="h-4 w-4" />
              Adoptar
            </a>
            <a href="#" className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-lg transition-all">
              <Heart className="h-4 w-4" />
              Dar en Adopción
            </a>
            <a href="#" className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-lg transition-all">
              <Search className="h-4 w-4" />
              Recursos
            </a>
            <a href="#" className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-lg transition-all">
              <User className="h-4 w-4" />
              Contacto
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
