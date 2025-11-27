"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Scissors } from "lucide-react"

export default function ForgotPassword() {
  const [email, setEmail] = useState("")
  const [step, setStep] = useState<"email" | "confirm">("email")
  const [timer, setTimer] = useState(0)
  const [maskedEmail, setMaskedEmail] = useState("")

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000)
      return () => clearInterval(interval)
    }
  }, [timer])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setMaskedEmail(email.replace(/(.{2})(.*)(@.*)/, "$1***$3"))
    setStep("confirm")
    setTimer(60)
  }

  const handleResend = () => {
    setTimer(60)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Scissors className="w-12 h-12 text-teal-500" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold text-white">Recuperar Senha</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <form onSubmit={handleSubmit} className="space-y-6 bg-slate-800 py-8 px-6 rounded-lg border border-slate-700">
          {step === "email" ? (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="seu@email.com"
                />
              </div>
              <button
                type="submit"
                className="w-full px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-md transition-colors"
              >
                Enviar Link
              </button>
            </>
          ) : (
            <>
              <div className="p-4 bg-slate-700 rounded-md text-center">
                <p className="text-slate-300 text-sm mb-2">Email enviado para:</p>
                <p className="text-white font-semibold">{maskedEmail}</p>
              </div>

              <div className="p-4 bg-teal-500/10 border border-teal-500/50 rounded-md">
                <p className="text-slate-300 text-sm text-center">
                  Clique no link de confirmação que foi enviado para seu email.
                </p>
              </div>

              <button
                type="button"
                onClick={handleResend}
                disabled={timer > 0}
                className="w-full px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-md transition-colors disabled:opacity-50"
              >
                {timer > 0 ? `Reenviar em ${timer}s` : "Reenviar Email"}
              </button>
            </>
          )}

          <div className="text-center">
            <Link href="/auth/client/login">
              <p className="text-sm text-teal-400 hover:text-teal-300">Voltar ao login</p>
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
