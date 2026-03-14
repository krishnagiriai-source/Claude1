import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center max-w-xl px-6">
        <p className="font-display text-[12rem] font-light leading-none text-gray-50 select-none">
          404
        </p>
        <div className="-mt-12 relative z-10">
          <h1 className="font-display text-4xl font-light text-charcoal-900 mb-4">
            Page Not Found
          </h1>
          <p className="text-charcoal-500 text-sm mb-8 leading-relaxed">
            The page you are looking for may have moved or does not exist. Return to our homepage to explore our premium gourmet food brands.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/" className="btn-gold text-white text-sm px-8 py-3.5 rounded-full flex items-center gap-2">
              Return Home <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="btn-outline-gold text-sm px-8 py-3.5 rounded-full">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
