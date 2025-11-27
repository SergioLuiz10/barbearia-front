"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { BarbershopLayout } from "@/components/barbershop-layout"
import { Send, MessageCircle } from "lucide-react"

interface ChatMessage {
  id: string
  sender: "user" | "support"
  message: string
  timestamp: string
}

export default function BarbershopChat() {
  const { user } = useAuth()
  const router = useRouter()
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputMessage, setInputMessage] = useState("")

  useEffect(() => {
    if (!user || user.role !== "barbershop") {
      router.push("/auth/barbershop/register")
      return
    }

    const stored = localStorage.getItem(`chat_${user.id}`)
    if (stored) {
      setMessages(JSON.parse(stored))
    } else {
      // Initial greeting
      const initial = [
        {
          id: "1",
          sender: "support" as const,
          message: "Olá! Bem-vindo ao chat de suporte do Your Barber. Como podemos ajudá-lo?",
          timestamp: new Date().toISOString(),
        },
      ]
      setMessages(initial)
      localStorage.setItem(`chat_${user.id}`, JSON.stringify(initial))
    }
  }, [user, router])

  const sendMessage = () => {
    if (!inputMessage.trim() || !user) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      message: inputMessage,
      timestamp: new Date().toISOString(),
    }

    const updated = [...messages, userMessage]

    // Auto response
    const autoResponse: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: "support",
      message: "Obrigado pela mensagem! Estamos aqui para ajudar. Qual é sua dúvida?",
      timestamp: new Date().toISOString(),
    }

    const finalMessages = [...updated, autoResponse]
    setMessages(finalMessages)
    localStorage.setItem(`chat_${user.id}`, JSON.stringify(finalMessages))
    setInputMessage("")
  }

  if (!user) return null

  return (
    <BarbershopLayout>
      <div className="max-w-2xl mx-auto h-screen md:h-auto flex flex-col">
        <h1 className="text-3xl font-bold text-white mb-6">Chat com Marketing</h1>

        <div className="flex-1 bg-slate-800 border border-slate-700 rounded-lg p-4 mb-4 overflow-y-auto space-y-4">
          {messages.length === 0 ? (
            <div className="text-center py-12">
              <MessageCircle className="w-16 h-16 text-slate-500 mx-auto mb-4" />
              <p className="text-slate-400">Nenhuma mensagem ainda</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.sender === "user" ? "bg-teal-500 text-white" : "bg-slate-700 text-slate-100"
                  }`}
                >
                  <p>{msg.message}</p>
                  <p className="text-xs mt-1 opacity-70">{new Date(msg.timestamp).toLocaleTimeString()}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Digite sua mensagem..."
            className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <button
            onClick={sendMessage}
            className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </BarbershopLayout>
  )
}
