"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { Scissors, ChevronRight, ChevronLeft } from "lucide-react"

const PREFERENCES = ["Corte Clássico", "Barba", "Aparar", "Pintura", "Lavagem"]

export default function ClientRegister() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    birthDate: "",
    preferences: [] as string[],
  })
  const [error, setError] = useState("")
  const { register } = useAuth()
  const router = useRouter()

  const validateAge = (birthDate: string) => {
    const today = new Date()
    const birth = new Date(birthDate)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    return age >= 18
  }

  const handleNext = async () => {
    if (step === 1) {
      if (!formData.name || !formData.email || !formData.password) {
        setError("Preencha todos os campos")
        return
      }
      if (formData.password.length < 6) {
        setError("Senha deve ter no mínimo 6 caracteres")
        return
      }
      setError("")
      setStep(2)
    } else if (step === 2) {
      if (!validateAge(formData.birthDate)) {
        setError("Você deve ter no mínimo 18 anos")
        return
      }
      setError("")
      setStep(3)
    } else if (step === 3) {
      try {
        await register({
          ...formData,
          role: "client",
        })
        router.push("/client")
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro ao registrar")
      }
    }
  }

  const togglePreference = (pref: string) => {
    setFormData({
      ...formData,
      preferences: formData.preferences.includes(pref)
        ? formData.preferences.filter((p) => p !== pref)
        : [...formData.preferences, pref],
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Scissors className="w-12 h-12 text-teal-500" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold text-white">Your Barber</h2>
        <p className="mt-2 text-center text-slate-400">Cadastre-se e comece a agendar</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        {/* Step Indicator */}
        <div className="flex justify-between mb-6">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-2 flex-1 mx-1 rounded ${s <= step ? "bg-teal-500" : "bg-slate-700"}`} />
          ))}
        </div>

        <form className="space-y-6 bg-slate-800 py-8 px-6 rounded-lg border border-slate-700">
          {error && (
            <div className="p-3 bg-red-500/20 border border-red-500/50 text-red-400 rounded-md text-sm">{error}</div>
          )}

          {step === 1 && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Nome Completo</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Senha</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="••••••••"
                />
              </div>
            </>
          )}

          {step === 2 && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Data de Nascimento</label>
              <input
                type="date"
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <p className="text-xs text-slate-400 mt-2">Você deve ter no mínimo 18 anos</p>
            </div>
          )}

          {step === 3 && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-4">
                Selecione suas preferências (opcional)
              </label>
              <div className="space-y-2">
                {PREFERENCES.map((pref) => (
                  <label
                    key={pref}
                    className="flex items-center gap-3 p-3 bg-slate-700 rounded-md cursor-pointer hover:bg-slate-600"
                  >
                    <input
                      type="checkbox"
                      checked={formData.preferences.includes(pref)}
                      onChange={() => togglePreference(pref)}
                      className="w-4 h-4 cursor-pointer"
                    />
                    <span className="text-white text-sm">{pref}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-md transition-colors flex items-center justify-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Voltar
              </button>
            )}
            <button
              type="button"
              onClick={handleNext}
              className="flex-1 px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-md transition-colors flex items-center justify-center gap-2"
            >
              {step === 3 ? "Cadastrar" : "Próximo"}
              {step < 3 && <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          <p className="text-center text-sm text-slate-400">
            Já tem conta?{" "}
            <Link href="/auth/client/login">
              <span className="text-teal-400 hover:text-teal-300 font-semibold">Faça login</span>
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
