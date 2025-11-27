"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { Scissors } from "lucide-react"

export default function ClientLogin() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    try {
      await login(email, password)
      router.push("/client")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao fazer login")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Scissors className="w-12 h-12 text-teal-500" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold text-white">Your Barber</h2>
        <p className="mt-2 text-center text-slate-400">Faça login na sua conta</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <form onSubmit={handleSubmit} className="space-y-6 bg-slate-800 py-8 px-6 rounded-lg border border-slate-700">
          {error && (
            <div className="p-3 bg-red-500/20 border border-red-500/50 text-red-400 rounded-md text-sm">{error}</div>
          )}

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

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-md transition-colors"
          >
            Entrar
          </button>

          <div className="text-center space-y-2">
            <Link href="/auth/forgot-password">
              <p className="text-sm text-teal-400 hover:text-teal-300">Esqueceu sua senha?</p>
            </Link>
            <p className="text-sm text-slate-400">
              Não tem conta?{" "}
              <Link href="/auth/client/register">
                <span className="text-teal-400 hover:text-teal-300 font-semibold">Cadastre-se</span>
              </Link>
            </p>
          </div>
        </form>

        {/* Demo credentials */}
        <div className="mt-6 p-4 bg-slate-800 rounded-lg border border-slate-700">
          <p className="text-xs text-slate-400 mb-2">Demo - Cliente:</p>
          <p className="text-xs text-slate-300">Email: cliente@test.com</p>
          <p className="text-xs text-slate-300">Senha: testando</p>
        </div>
      </div>
    </div>
  )
}
