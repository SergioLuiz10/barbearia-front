"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { BarbershopLayout } from "@/components/barbershop-layout"
import type { Barbershop } from "@/types"

export default function BarbershopProfile() {
  const { user } = useAuth()
  const router = useRouter()
  const [barbershop, setBarbershop] = useState<Barbershop | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    description: "",
  })

  useEffect(() => {
    if (!user || user.role !== "barbershop") {
      router.push("/auth/barbershop/register")
      return
    }

    const bs = JSON.parse(localStorage.getItem("barbershops") || "[]")
    const current = bs.find((b: Barbershop) => b.id === user.id)
    if (current) {
      setBarbershop(current)
      setFormData({
        name: current.name,
        phone: current.phone,
        address: current.address,
        description: current.description || "",
      })
    }
  }, [user, router])

  const handleSave = () => {
    if (!barbershop) return

    const bs = JSON.parse(localStorage.getItem("barbershops") || "[]")
    const updated = bs.map((b: Barbershop) => (b.id === barbershop.id ? { ...b, ...formData } : b))
    localStorage.setItem("barbershops", JSON.stringify(updated))
    setBarbershop({ ...barbershop, ...formData })
    setIsEditing(false)
  }

  if (!barbershop || !user) return null

  return (
    <BarbershopLayout>
      <div className="max-w-2xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Perfil da Barbearia</h1>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors"
          >
            {isEditing ? "Cancelar" : "Editar"}
          </button>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 md:p-8 space-y-6">
          {isEditing ? (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSave()
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Nome</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Telefone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Endereço</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Descrição</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
                  rows={4}
                />
              </div>

              <button
                type="submit"
                className="w-full px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors"
              >
                Salvar Mudanças
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              <div>
                <p className="text-slate-400 text-sm mb-1">Nome</p>
                <p className="text-white text-lg font-semibold">{barbershop.name}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-slate-400 text-sm mb-1">Telefone</p>
                  <p className="text-white">{barbershop.phone}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-1">Plano</p>
                  <p className="text-white">{barbershop.plan === "monthly" ? "Mensal (R$ 100)" : "Anual (R$ 1.100)"}</p>
                </div>
              </div>

              <div>
                <p className="text-slate-400 text-sm mb-1">Endereço</p>
                <p className="text-white">{barbershop.address}</p>
              </div>

              <div>
                <p className="text-slate-400 text-sm mb-1">Descrição</p>
                <p className="text-white">{barbershop.description || "Sem descrição"}</p>
              </div>

              <div className="pt-4 border-t border-slate-700">
                <p className="text-slate-400 text-sm mb-1">CNPJ</p>
                <p className="text-white font-mono">{barbershop.cnpj}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </BarbershopLayout>
  )
}
