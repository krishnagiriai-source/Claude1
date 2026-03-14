'use client'
import { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'

const enquiryTypes = [
  'Product Enquiry',
  'Bulk / B2B Order',
  'Distribution Partnership',
  'Hotel / Restaurant Supply',
  'Retail Chain Supply',
  'New Brand Listing',
  'Press / Media',
  'Other',
]

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    // Simulate submission — replace with your email API (Resend, Formspree, etc.)
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-gold-50 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-8 h-8 text-gold-500" />
        </div>
        <h3 className="font-display text-3xl font-light mb-3">Message Sent</h3>
        <p className="text-charcoal-500 text-sm max-w-sm leading-relaxed">
          Thank you for reaching out. Our sales team will get back to you within 1 business day.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-gold-600 text-sm hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-charcoal-500 tracking-wider uppercase mb-2">
            Full Name *
          </label>
          <input
            type="text"
            required
            placeholder="Your name"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold-400/60 transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs text-charcoal-500 tracking-wider uppercase mb-2">
            Business Name *
          </label>
          <input
            type="text"
            required
            placeholder="Hotel / Restaurant / Company"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold-400/60 transition-colors"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-charcoal-500 tracking-wider uppercase mb-2">
            Email *
          </label>
          <input
            type="email"
            required
            placeholder="your@email.com"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold-400/60 transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs text-charcoal-500 tracking-wider uppercase mb-2">
            Phone *
          </label>
          <input
            type="tel"
            required
            placeholder="+91 XXXXX XXXXX"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold-400/60 transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-charcoal-500 tracking-wider uppercase mb-2">
          Enquiry Type
        </label>
        <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold-400/60 transition-colors bg-white text-charcoal-700">
          {enquiryTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs text-charcoal-500 tracking-wider uppercase mb-2">
          City / Location
        </label>
        <input
          type="text"
          placeholder="Mumbai, Delhi, Bangalore…"
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold-400/60 transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs text-charcoal-500 tracking-wider uppercase mb-2">
          Message
        </label>
        <textarea
          rows={5}
          placeholder="Tell us about your requirements — products needed, quantities, delivery location, etc."
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold-400/60 transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-gold text-white font-medium tracking-wider text-sm uppercase w-full py-4 rounded-full flex items-center justify-center gap-2 disabled:opacity-70"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send Message <Send className="w-4 h-4" />
          </>
        )}
      </button>

      <p className="text-charcoal-400 text-xs text-center">
        We typically respond within 1 business day. Your information is kept strictly confidential.
      </p>
    </form>
  )
}
