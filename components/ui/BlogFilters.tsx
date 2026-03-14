'use client'
import { useState } from 'react'

const categories = ['All', 'Chef Guides', 'Ingredient Education', 'Restaurant Trends', 'Industry Insights']

export default function BlogFilters() {
  const [active, setActive] = useState('All')

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          className={`flex-shrink-0 text-xs font-medium px-5 py-2.5 rounded-full border transition-all ${
            active === cat
              ? 'bg-obsidian text-white border-obsidian'
              : 'border-gray-200 text-charcoal-600 hover:border-gold-300 hover:text-gold-600'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
