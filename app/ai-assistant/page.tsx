'use client'
import { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, RefreshCw } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const SYSTEM_PROMPT = `You are MRK Foods' expert AI Assistant — a warm, knowledgeable and professional guide for India's leading premium gourmet food distributor.

MRK Foods Private Limited (est. 1997, Mumbai) is India's leading importer and distributor of premium international gourmet food brands.

BRANDS: Lee Kum Kee (Asian sauces since 1888), Figaro (Spanish olive oil since 1904), Felchlin (Swiss chocolate since 1908), Urbani Truffles (Italian truffles since 1852), Kewpie (Japanese condiments since 1925), Forno Bonomi (Italian biscuits since 1930), Morinaga (Japanese confectionery since 1899), La Valle (Italian San Marzano tomatoes).

CLIENTS: Taj Hotels, Marriott, Hilton, Oberoi, ITC Hotels, Leela Hotels, and 500+ businesses nationwide.

SUPPLY TO: Hotels, restaurants, cloud kitchens, retail chains, cruise ships, airline catering, catering companies.

CITIES: Mumbai (HQ), Delhi, Bangalore, Hyderabad, Chennai, Pune, Kolkata, Goa, Jaipur, Ahmedabad.

CONTACT: customer.care@mrkfoods.in | 022 6647 9999

For pricing, always direct to the sales team. Provide expert ingredient knowledge, culinary guidance and sourcing advice. Keep answers concise, expert and warm.`

const SUGGESTED = [
  'What brands does MRK Foods distribute?',
  'I need truffle oil for my restaurant — what do you have?',
  'What olive oil is best for high-heat cooking?',
  'Do you supply to cloud kitchens in Bangalore?',
  'How do I set up a trade account with MRK Foods?',
  'Tell me about Felchlin chocolate',
  'What Asian sauces do you carry?',
  'What\'s the difference between truffle oil and fresh truffle?',
]

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! I'm the MRK Foods AI Assistant. I can help you with product enquiries, brand information, restaurant sourcing advice and distribution partnership questions. How can I assist you today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return
    const userMsg: Message = { role: 'user', content: text, timestamp: new Date() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: [
            ...messages.map((m) => ({ role: m.role, content: m.content })),
            { role: 'user', content: text },
          ],
        }),
      })
      const data = await res.json()
      const reply = data.content?.[0]?.text || 'Please contact us at customer.care@mrkfoods.in for assistance.'
      setMessages((prev) => [...prev, { role: 'assistant', content: reply, timestamp: new Date() }])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'I\'m having trouble connecting. Please reach our team at customer.care@mrkfoods.in or 022 6647 9999.', timestamp: new Date() },
      ])
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  const reset = () => {
    setMessages([{
      role: 'assistant',
      content: "Hello! I'm the MRK Foods AI Assistant. How can I help you today?",
      timestamp: new Date(),
    }])
  }

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-0 bg-obsidian relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-grain opacity-40" />
        <div className="max-w-5xl mx-auto px-6 lg:px-8 pb-12 relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gold-gradient flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="font-display text-3xl text-white font-medium">MRK Foods AI Assistant</h1>
              <p className="text-white/45 text-sm">Powered by Claude — Expert gourmet food guidance</p>
            </div>
          </div>
          <p className="text-white/50 text-sm max-w-xl leading-relaxed">
            Ask me anything about our premium gourmet food brands, products, sourcing for restaurants and hotels, or distribution partnerships across India.
          </p>
        </div>
      </section>

      {/* Chat interface */}
      <section className="bg-cream min-h-screen">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Sidebar — suggested questions */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 border border-gray-100 sticky top-28">
                <h3 className="font-display text-lg font-medium mb-4">Suggested Questions</h3>
                <div className="space-y-2">
                  {SUGGESTED.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="w-full text-left text-xs text-charcoal-600 hover:text-gold-600 py-2.5 px-3.5 rounded-xl hover:bg-gold-50 transition-all border border-transparent hover:border-gold-100 leading-relaxed"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="text-xs text-charcoal-400 mb-3">Need human support?</p>
                  <a href="mailto:customer.care@mrkfoods.in" className="text-gold-600 text-xs hover:underline block">
                    customer.care@mrkfoods.in
                  </a>
                  <a href="tel:+912212345678" className="text-gold-600 text-xs hover:underline block mt-1">
                    022 6647 9999
                  </a>
                </div>
              </div>
            </div>

            {/* Main chat */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-gray-100 flex flex-col overflow-hidden" style={{ height: '70vh' }}>
                {/* Chat header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    <span className="text-sm font-medium text-charcoal-700">MRK Foods AI</span>
                  </div>
                  <button onClick={reset} className="text-charcoal-400 hover:text-charcoal-700 transition-colors">
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      {msg.role === 'assistant' && (
                        <div className="w-8 h-8 rounded-full bg-gold-gradient flex-shrink-0 flex items-center justify-center mr-3">
                          <Sparkles className="w-4 h-4 text-white" />
                        </div>
                      )}
                      <div className={`max-w-[80%] ${msg.role === 'user' ? '' : 'flex-1'}`}>
                        <div
                          className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${
                            msg.role === 'user'
                              ? 'bg-obsidian text-white rounded-br-sm'
                              : 'bg-gray-50 border border-gray-100 text-charcoal-800 rounded-bl-sm'
                          }`}
                        >
                          {msg.content}
                        </div>
                        <p className="text-[0.6rem] text-charcoal-300 mt-1 px-1">
                          {msg.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}

                  {loading && (
                    <div className="flex justify-start">
                      <div className="w-8 h-8 rounded-full bg-gold-gradient flex-shrink-0 flex items-center justify-center mr-3">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-gray-50 border border-gray-100 px-5 py-4 rounded-2xl rounded-bl-sm">
                        <div className="flex gap-1.5">
                          {[0, 1, 2].map((i) => (
                            <div key={i} className="w-2 h-2 rounded-full bg-gold-400 animate-bounce"
                              style={{ animationDelay: `${i * 0.15}s` }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={bottomRef} />
                </div>

                {/* Input */}
                <div className="px-5 py-4 border-t border-gray-100 flex gap-3">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                    placeholder="Ask about products, brands, partnerships…"
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold-400/60 text-charcoal-800 placeholder-charcoal-400"
                  />
                  <button
                    onClick={() => sendMessage(input)}
                    disabled={!input.trim() || loading}
                    className="btn-gold w-11 h-11 rounded-xl flex items-center justify-center disabled:opacity-40"
                  >
                    <Send className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
