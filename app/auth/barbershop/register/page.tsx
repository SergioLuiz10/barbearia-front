"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Scissors, CheckCircle } from "lucide-react"

export default function BarbershopRegister() {
  const [step, setStep] = useState<"register" | "cnpj" | "plan">("register")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    cnpj: "",
    phone: "",
    address: "",
  })
  const [cnpjValidation, setCnpjValidation] = useState<"pending" | "success" | "error">("pending")
  const [selectedPlan, setSelectedPlan] = useState<"monthly" | "annual" | null>(null)
  const router = useRouter()

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.password) {
      setStep("cnpj")
    }
  }

  const validateCNPJ = () => {
    // Simulate CNPJ validation
    setCnpjValidation("success")
    setTimeout(() => {
      setStep("plan")
    }, 1500)
  }

  const completRegistration = () => {
    if (selectedPlan) {
      // Save to localStorage
      const barbershop = {
        id: Date.now().toString(),
        ...formData,
        plan: selectedPlan,
        services: [],
        team: [],
      }

      const barbershops = JSON.parse(localStorage.getItem("barbershops") || "[]")
      barbershops.push(barbershop)
      localStorage.setItem("barbershops", JSON.stringify(barbershops))

      // Auto-login
      const user = {
        id: barbershop.id,
        email: formData.email,
        name: formData.name,
        role: "barbershop" as const,
      }

      localStorage.setItem("currentUser", JSON.stringify(user))
      router.push("/barbershop")
    }
  }

  // Seeding demo data
  React.useEffect(() => {
    const demoUsers = [
      {
        id: "1",
        email: "cliente@test.com",
        name: "João Silva",
        role: "client",
        preferences: ["Corte Clássico", "Barba"],
      },
      { id: "2", email: "barber@test.com", name: "Maria Santos", role: "barbershop" },
    ]

    if (!localStorage.getItem("users")) {
      localStorage.setItem("users", JSON.stringify(demoUsers))
    }

    const demoBarbershops = [
      {
        id: "1",
        name: "Barbearia Central",
        cnpj: "12.345.678/0001-90",
        phone: "(11) 99999-8888",
        address: "Rua Principal, 100 - São Paulo",
        plan: "monthly",
        services: [
          { id: "1", name: "Corte", price: 45, duration: 30, description: "Corte clássico", available: true },
          { id: "2", name: "Barba", price: 35, duration: 25, description: "Aparação de barba", available: true },
          {
            id: "3",
            name: "Aparar",
            price: 25,
            duration: 15,
            description: "Aparação completa",
            available: false,
            unavailableReason: "Falta de material",
          },
        ],
        team: [
          {
            id: "1",
            name: "Carlos",
            role: "barber",
            specialties: ["Corte Clássico", "Barba"],
            image: "/placeholder.svg",
          },
          {
            id: "2",
            name: "João",
            role: "barber",
            specialties: ["Corte Moderno", "Pintura"],
            image: "/placeholder.svg",
          },
        ],
      },
    ]

    if (!localStorage.getItem("barbershops")) {
      localStorage.setItem("barbershops", JSON.stringify(demoBarbershops))
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Scissors className="w-12 h-12 text-teal-500" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold text-white">Your Barber</h2>
        <p className="mt-2 text-center text-slate-400">Cadastre sua barbearia</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        {/* Step Indicator */}
        <div className="flex justify-between mb-6">
          {["register", "cnpj", "plan"].map((s, idx) => (
            <div
              key={s}
              className={`h-2 flex-1 mx-1 rounded ${["register", "cnpj", "plan"].indexOf(step) >= idx ? "bg-teal-500" : "bg-slate-700"}`}
            />
          ))}
        </div>

        <div className="bg-slate-800 py-8 px-6 rounded-lg border border-slate-700">
          {step === "register" && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Nome da Barbearia</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Sua barbearia"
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
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Telefone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="(11) 99999-8888"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Endereço</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Rua, número - Cidade"
                />
              </div>
              <button
                type="submit"
                className="w-full px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-md transition-colors"
              >
                Próximo
              </button>
            </form>
          )}

          {step === "cnpj" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">CNPJ</label>
                <input
                  type="text"
                  value={formData.cnpj}
                  onChange={(e) => setFormData({ ...formData, cnpj: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="12.345.678/0001-90"
                />
              </div>

              {cnpjValidation === "pending" && (
                <button
                  type="button"
                  onClick={validateCNPJ}
                  className="w-full px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-md transition-colors"
                >
                  Validar CNPJ
                </button>
              )}

              {cnpjValidation === "success" && (
                <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-md flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 font-semibold">CNPJ válido!</span>
                </div>
              )}
            </div>
          )}

          {step === "plan" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Escolha seu plano</h3>
              <div
                onClick={() => setSelectedPlan("monthly")}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedPlan === "monthly"
                    ? "border-teal-500 bg-teal-500/10"
                    : "border-slate-600 hover:border-slate-500"
                }`}
              >
                <h4 className="text-white font-bold mb-1">Plano Mensal</h4>
                <p className="text-teal-400 text-2xl font-bold">R$ 100</p>
                <p className="text-slate-400 text-sm mt-1">/mês</p>
              </div>

              <div
                onClick={() => setSelectedPlan("annual")}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedPlan === "annual"
                    ? "border-teal-500 bg-teal-500/10"
                    : "border-slate-600 hover:border-slate-500"
                }`}
              >
                <h4 className="text-white font-bold mb-1">Plano Anual</h4>
                <p className="text-teal-400 text-2xl font-bold">R$ 1.100</p>
                <p className="text-slate-400 text-sm mt-1">/ano (economize R$ 100)</p>
              </div>

              <button
                type="button"
                onClick={completRegistration}
                disabled={!selectedPlan}
                className="w-full px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-md transition-colors disabled:opacity-50 mt-6"
              >
                Finalizar Cadastro
              </button>
            </div>
          )}

          <div className="text-center mt-4">
            <Link href="/">
              <p className="text-sm text-teal-400 hover:text-teal-300">Voltar ao início</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
