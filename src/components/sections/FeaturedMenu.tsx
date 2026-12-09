"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import MenuItemCard from "@/components/ui/menu-item-card"
import type { MenuItem } from "@/types"

export default function FeaturedMenu() {
  const [featuredItems, setFeaturedItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchFeaturedItems = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch("/api/product?is_featured=true")

        if (!response.ok) {
          throw new Error(`Failed to fetch featured items: ${response.status}`)
        }

        const data = await response.json()
        setFeaturedItems(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred while fetching featured items")
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedItems()
  }, [])

  if (loading) {
    return (
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-100 to-neutral-900">
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-neutral-900 drop-shadow-sm">
              Featured <span className="text-neutral-500 drop-shadow-sm">Dishes</span>
            </h2>
            <p className="text-xl text-neutral-900 max-w-2xl mx-auto drop-shadow-sm">
              Loading our most popular Japanese dishes...
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="backdrop-blur-md bg-neutral-200/40 rounded-2xl p-6 border border-neutral-300 shadow-xl">
                <div className="animate-pulse">
                  <div className="bg-neutral-200/50 h-48 rounded-lg mb-4"></div>
                  <div className="h-4 bg-neutral-200/50 rounded mb-2"></div>
                  <div className="h-3 bg-neutral-200/50 rounded mb-4"></div>
                  <div className="h-4 bg-neutral-200/50 rounded w-20"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-100 to-neutral-900"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4 text-neutral-900">
              Featured <span className="text-neutral-500">Dishes</span>
            </h2>
            <p className="text-xl text-neutral-900 max-w-2xl mx-auto">{error}</p>
          </div>
        </div>
      </section>
    )
  }

  if (featuredItems.length === 0) {
    return (
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-100 to-neutral-900"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4 text-neutral-900">
              Featured <span className="text-neutral-500">Dishes</span>
            </h2>
            <p className="text-xl text-neutral-900 max-w-2xl mx-auto">No featured dishes available at the moment.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-100 to-neutral-900">
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-neutral-900 drop-shadow-sm">
            Featured <span className="text-neutral-500 drop-shadow-sm">Dishes</span>
          </h2>
          <p className="text-xl text-neutral-900 max-w-2xl mx-auto drop-shadow-sm">
            Discover our most popular Japanese dishes, crafted with authentic flavors and fresh ingredients
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
          {featuredItems.map((item, index) => (
            <div
              key={item.id}
              className="transform hover:scale-105 transition-all duration-300"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <MenuItemCard item={item} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-block backdrop-blur-md bg-neutral-200/20 rounded-2xl p-2 border border-neutral-300 shadow-xl">
            <Button
              size="lg"
              className="bg-black hover:bg-neutral-800 px-12 py-6 shadow-2xl text-white font-semibold rounded-xl border-0 backdrop-blur-sm hover:shadow-neutral-700/25 transition-all duration-300 hover:scale-105"
            >
              <a href="/menu" className="flex items-center gap-2">
                View Full Menu
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}