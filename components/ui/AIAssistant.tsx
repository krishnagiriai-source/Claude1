'use client'
import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Sparkles } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const SYSTEM_PROMPT = `You are MRK Foods' AI Assistant — a knowledgeable, professional and warm guide for India's leading premium gourmet food distributor.

MRK Foods Private Limited is India's leading importer and distributor of premium international gourmet food brands, founded in 1997, headquartered in Mumbai.

Brands distributed: Lee Kum Kee (Asian sauces), Figaro (Spanish olive oil), Felchlin (Swiss chocolate), Urbani Truffles (Italian truffles), Kewpie (Japanese condiments), Forno Bonomi (Italian biscuits), Morinaga (Japanese confectionery), La Valle (Italian tomatoes).

Customers served: Luxury hotels (Taj, Marriott, Hilton, Oberoi), fine dining restaurants, cloud kitchens, retail chains, cruise ships, airline catering.

You help with:
- Product enquiries and recommendations
- Brand information
- Restaurant/hotel sourcing guidance
- Distribution partnership enquiries
- Ordering and minimum quantities
- Pricing enquiries (direct to sales team)

Always be professional, warm and knowledgeable. For pricing, always direct to the sales team at customer.care@mrkfoods.in or 022 6647 9999. Keep responses concise and helpful.`

const QUICK_QUESTIONS = [
  'What olive oil brands do you carry?',
  'Do you supply Taj Hotels?',
  'How to become a distribution partner?',
  'What truffle products are available?',
]

export default function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! I'm your MRK Foods guide. Ask me anything about our premium gourmet brands, products, or how to partner with us. 🌟",
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return

    const userMessage: Message = { role: 'user', content: text }
    setMessages((prev) => [...prev, userMessage])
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
      const reply = data.content?.[0]?.text || "I'm having trouble connecting. Please email us at customer.care@mrkfoods.in"
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: "I'm having trouble connecting right now. Please reach us at customer.care@mrkfoods.in or call 022 6647 9999." },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[360px] max-h-[500px] flex flex-col rounded-2xl shadow-luxury overflow-hidden border border-gold-200/30"
          style={{ background: 'white' }}>
          {/* Header */}
          <div className="bg-obsidian px-5 py-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gold-gradient flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-white text-sm font-medium">MRK Foods AI</p>
                <p className="text-green-400 text-[0.65rem]">● Online</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/50 hover:text-white transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0 bg-gray-50/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[82%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-obsidian text-white rounded-br-sm'
                      : 'bg-white border border-gray-100 text-charcoal-800 rounded-bl-sm shadow-sm'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm">
                  <div className="flex gap-1">
                    {[0,1,2].map((i) => (
                      <div key={i} className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick questions */}
          {messages.length <= 1 && (
            <div className="px-4 py-2 border-t border-gray-100 bg-white flex-shrink-0">
              <div className="flex flex-wrap gap-1.5">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-[0.65rem] px-3 py-1.5 rounded-full bg-gold-50 text-gold-700 border border-gold-200/60 hover:bg-gold-100 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="px-4 py-3 bg-white border-t border-gray-100 flex gap-2 flex-shrink-0">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
              placeholder="Ask about products, brands, partnerships…"
              className="flex-1 text-sm bg-gray-50 border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:border-gold-400/60 text-charcoal-800 placeholder-charcoal-400"
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || loading}
              className="btn-gold w-9 h-9 rounded-full flex items-center justify-center disabled:opacity-40"
            >
              <Send className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        </div>
      )}

      {/* FAB Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full btn-gold shadow-gold flex items-center justify-center transition-all hover:scale-105"
        aria-label="Open AI assistant"
      >
        {open ? (
          <X className="w-5 h-5 text-white" />
        ) : (
          <MessageCircle className="w-5 h-5 text-white" />
        )}
      </button>
    </>
  )
}
