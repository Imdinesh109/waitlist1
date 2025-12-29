"use client"

import type React from "react"

import { useState } from "react"
import MatrixShader from "@/components/ui/martrix-shader"
import Card6 from "@/components/ui/card-6"
import ModalPopup from "@/components/ui/modal-popup"

export default function WaitlistPage() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [error, setError] = useState("")
  const [alreadyExists, setAlreadyExists] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch('/api/add-to-waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        const data = await response.json()
        setAlreadyExists(data.alreadyExists || false)
        setSubmitted(true)
        setShowModal(true)
        setEmail("")
      } else {
        const data = await response.json()
        setError(data.error || 'Something went wrong.')
      }
    } catch (error) {
      setError('Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setTimeout(() => setSubmitted(false), 300)
  }

  return (
    <main className="relative w-full min-h-screen overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <MatrixShader />
      </div>

      <div className="relative z-20 w-full min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <Card6>
            <div className="space-y-8">
              <div className="space-y-3 text-center">
                <div className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-white/80">
                  Join Our Waitlist
                </div>
                <h1 className="text-4xl font-bold text-white">Be First In Line</h1>
                <p className="text-base text-white/60">
                  Get exclusive early access to our revolutionary product and shape its future.
                </p>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/20 transition-all"
                    />
                  </div>
                  {error && (
                    <div className="p-4 rounded-lg bg-red-500/20 border border-red-500/50">
                        <p className="text-red-300 text-center font-medium">{error}</p>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-lg bg-white text-black font-semibold hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    {loading ? "Joining..." : "Join Waitlist"}
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-green-500/20 border border-green-500/50">
                    <p className="text-green-300 text-center font-medium">
                      {alreadyExists ? "✓ You're already on the waitlist!" : "✓ Successfully joined the waitlist!"}
                    </p>
                  </div>
                  <p className="text-sm text-white/60 text-center">
                    {alreadyExists ? "We'll notify you as soon as we launch." : "Check your email for confirmation. We'll notify you as soon as we launch."}
                  </p>
                </div>
              )}

              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-white">✓</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Early Access</p>
                    <p className="text-xs text-white/60">Be among the first to experience the product</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-white">✓</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Special Pricing</p>
                    <p className="text-xs text-white/60">Exclusive launch pricing for waitlist members</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-white">✓</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Direct Input</p>
                    <p className="text-xs text-white/60">Your feedback will directly shape our product</p>
                  </div>
                </div>
              </div>
            </div>
          </Card6>
        </div>
      </div>

      <ModalPopup isOpen={showModal} onClose={handleCloseModal}>
        <Card6>
          <div className="space-y-6 text-center">
            <div className="space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-400/30 to-emerald-400/30 border border-green-400/50">
                <span className="text-3xl">✓</span>
              </div>
              <h2 className="text-2xl font-bold text-white">{alreadyExists ? "you're already in" : "You're In!"}</h2>
              <p className="text-white/60">Thank you for joining our waitlist. We're excited to have you on board.</p>
            </div>

            <div className="space-y-3 p-4 rounded-lg bg-white/5 border border-white/10">
              <p className="text-sm text-white/80">
                <span className="font-semibold text-white">What's Next?</span>
              </p>
              <ul className="space-y-2 text-left text-sm text-white/60">
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Check your email for a confirmation message</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Get early access to exclusive updates</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Unlock special launch pricing</span>
                </li>
              </ul>
            </div>

            <button
              onClick={handleCloseModal}
              className="w-full py-3 rounded-lg bg-white text-black font-semibold hover:bg-white/90 transition-all duration-200"
            >
              Close
            </button>
          </div>
        </Card6>
      </ModalPopup>
    </main>
  )
}
