"use client"

import type React from "react"
import { useEffect } from "react"

interface ModalPopupProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
}

export default function ModalPopup({ isOpen, onClose, children }: ModalPopupProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>

      {/* Modal Content */}
      <div className="relative z-10 w-full max-w-md mx-4 animate-in fade-in scale-95 duration-200">
        <button onClick={onClose} className="absolute -top-10 right-0 text-white/60 hover:text-white transition-colors">
          ✕
        </button>
        {children}
      </div>
    </div>
  )
}
