import { Header } from "@/components/header"
import { SearchFilters } from "@/components/search-filters"
import { PetGrid } from "@/components/pet-grid"
import { Hero } from "@/components/hero"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <main className="container mx-auto px-4 py-8">
        <SearchFilters />
        <PetGrid />
      </main>
    </div>
  )
}
