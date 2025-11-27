"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { BarbershopLayout } from "@/components/barbershop-layout"
import type { Barbershop, Service } from "@/types"
import { Plus, Trash2, Edit2 } from "lucide-react"

export default function BarbershopServices() {
  const { user } = useAuth()
  const router = useRouter()
  const [barbershop, setBarbershop] = useState<Barbershop | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    duration: "",
    description: "",
    available: true,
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
    }
  }, [user, router])

  const handleAddOrEdit = () => {
    if (!barbershop || !formData.name || !formData.price || !formData.duration) return

    const newService: Service = {
      id: editingId || Date.now().toString(),
      name: formData.name,
      price: Number.parseFloat(formData.price),
      duration: Number.parseInt(formData.duration),
      description: formData.description,
      available: formData.available,
    }

    let services = [...barbershop.services]
    if (editingId) {
      services = services.map((s) => (s.id === editingId ? newService : s))
    } else {
      services.push(newService)
    }

    const updated = { ...barbershop, services }
    const bs = JSON.parse(localStorage.getItem("barbershops") || "[]")
    const updatedBs = bs.map((b: Barbershop) => (b.id === barbershop.id ? updated : b))
    localStorage.setItem("barbershops", JSON.stringify(updatedBs))
    setBarbershop(updated)

    setFormData({ name: "", price: "", duration: "", description: "", available: true })
    setEditingId(null)
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    if (!barbershop || !confirm("Tem certeza?")) return

    const services = barbershop.services.filter((s) => s.id !== id)
    const updated = { ...barbershop, services }
    const bs = JSON.parse(localStorage.getItem("barbershops") || "[]")
    const updatedBs = bs.map((b: Barbershop) => (b.id === barbershop.id ? updated : b))
    localStorage.setItem("barbershops", JSON.stringify(updatedBs))
    setBarbershop(updated)
  }

  const startEdit = (service: Service) => {
    setEditingId(service.id)
    setFormData({
      name: service.name,
      price: service.price.toString(),
      duration: service.duration.toString(),
      description: service.description || "",
      available: service.available,
    })
    setShowForm(true)
  }

  if (!barbershop || !user) return null

  return (
    <BarbershopLayout>
      <div>
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Serviços</h1>
          <button
            onClick={() => {
              setShowForm(!showForm)
              setEditingId(null)
              setFormData({ name: "", price: "", duration: "", description: "", available: true })
            }}
            className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Novo Serviço
          </button>
        </div>

        {showForm && (
          <div className="mb-8 p-6 bg-slate-800 border border-slate-700 rounded-lg">
            <h2 className="text-xl font-bold text-white mb-4">{editingId ? "Editar Serviço" : "Novo Serviço"}</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Nome</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Preço (R$)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Duração (min)</label>
                  <input
                    type="number"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Descrição</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
                  rows={2}
                />
              </div>

              <label className="flex items-center gap-2 text-white">
                <input
                  type="checkbox"
                  checked={formData.available}
                  onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                  className="w-4 h-4 cursor-pointer"
                />
                <span>Disponível</span>
              </label>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleAddOrEdit}
                  className="flex-1 px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors"
                >
                  {editingId ? "Atualizar" : "Adicionar"}
                </button>
                <button
                  onClick={() => {
                    setShowForm(false)
                    setEditingId(null)
                    setFormData({ name: "", price: "", duration: "", description: "", available: true })
                  }}
                  className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-4">
          {barbershop.services.map((service) => (
            <div
              key={service.id}
              className="p-4 bg-slate-800 border border-slate-700 rounded-lg hover:border-teal-500 transition-colors"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-white font-semibold text-lg">{service.name}</h3>
                  <p className="text-slate-400 text-sm">{service.description}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(service)}
                    className="p-2 hover:bg-slate-700 rounded-lg text-teal-400 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(service.id)}
                    className="p-2 hover:bg-slate-700 rounded-lg text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex gap-4">
                  <div>
                    <p className="text-slate-400 text-xs">Preço</p>
                    <p className="text-teal-400 font-bold">R$ {service.price.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">Duração</p>
                    <p className="text-white font-bold">{service.duration}min</p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    service.available ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {service.available ? "Disponível" : "Indisponível"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BarbershopLayout>
  )
}
