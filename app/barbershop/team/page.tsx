"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { BarbershopLayout } from "@/components/barbershop-layout"
import type { Barbershop, TeamMember } from "@/types"
import { Plus, Trash2, Edit2 } from "lucide-react"

const SPECIALTIES = ["Corte Clássico", "Barba", "Aparar", "Pintura", "Lavagem"]
const ROLES = ["barber", "attendant"] as const

export default function BarbershopTeam() {
  const { user } = useAuth()
  const router = useRouter()
  const [barbershop, setBarbershop] = useState<Barbershop | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    role: "barber" as const,
    specialties: [] as string[],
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
    if (!barbershop || !formData.name || formData.specialties.length === 0) return

    const newMember: TeamMember = {
      id: editingId || Date.now().toString(),
      name: formData.name,
      role: formData.role,
      specialties: formData.specialties,
    }

    let team = [...barbershop.team]
    if (editingId) {
      team = team.map((m) => (m.id === editingId ? newMember : m))
    } else {
      team.push(newMember)
    }

    const updated = { ...barbershop, team }
    const bs = JSON.parse(localStorage.getItem("barbershops") || "[]")
    const updatedBs = bs.map((b: Barbershop) => (b.id === barbershop.id ? updated : b))
    localStorage.setItem("barbershops", JSON.stringify(updatedBs))
    setBarbershop(updated)

    setFormData({ name: "", role: "barber", specialties: [] })
    setEditingId(null)
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    if (!barbershop || !confirm("Tem certeza?")) return

    const team = barbershop.team.filter((m) => m.id !== id)
    const updated = { ...barbershop, team }
    const bs = JSON.parse(localStorage.getItem("barbershops") || "[]")
    const updatedBs = bs.map((b: Barbershop) => (b.id === barbershop.id ? updated : b))
    localStorage.setItem("barbershops", JSON.stringify(updatedBs))
    setBarbershop(updated)
  }

  const startEdit = (member: TeamMember) => {
    setEditingId(member.id)
    setFormData({
      name: member.name,
      role: member.role,
      specialties: [...member.specialties],
    })
    setShowForm(true)
  }

  const toggleSpecialty = (specialty: string) => {
    setFormData({
      ...formData,
      specialties: formData.specialties.includes(specialty)
        ? formData.specialties.filter((s) => s !== specialty)
        : [...formData.specialties, specialty],
    })
  }

  if (!barbershop || !user) return null

  return (
    <BarbershopLayout>
      <div>
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Equipe</h1>
          <button
            onClick={() => {
              setShowForm(!showForm)
              setEditingId(null)
              setFormData({ name: "", role: "barber", specialties: [] })
            }}
            className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Novo Membro
          </button>
        </div>

        {showForm && (
          <div className="mb-8 p-6 bg-slate-800 border border-slate-700 rounded-lg">
            <h2 className="text-xl font-bold text-white mb-4">{editingId ? "Editar Membro" : "Novo Membro"}</h2>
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

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Função</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as typeof formData.role })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="barber">Barbeiro</option>
                  <option value="attendant">Atendente</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Especialidades</label>
                <div className="space-y-2">
                  {SPECIALTIES.map((spec) => (
                    <label
                      key={spec}
                      className="flex items-center gap-2 p-2 bg-slate-700 rounded cursor-pointer hover:bg-slate-600"
                    >
                      <input
                        type="checkbox"
                        checked={formData.specialties.includes(spec)}
                        onChange={() => toggleSpecialty(spec)}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <span className="text-slate-300">{spec}</span>
                    </label>
                  ))}
                </div>
              </div>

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
                    setFormData({ name: "", role: "barber", specialties: [] })
                  }}
                  className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          {barbershop.team.map((member) => (
            <div
              key={member.id}
              className="p-4 bg-slate-800 border border-slate-700 rounded-lg hover:border-teal-500 transition-colors"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-white font-semibold text-lg">{member.name}</h3>
                  <p className="text-slate-400 text-xs">{member.role === "barber" ? "💇 Barbeiro" : "👤 Atendente"}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(member)}
                    className="p-2 hover:bg-slate-700 rounded-lg text-teal-400 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(member.id)}
                    className="p-2 hover:bg-slate-700 rounded-lg text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <p className="text-slate-400 text-xs mb-2">Especialidades:</p>
                <div className="flex flex-wrap gap-1">
                  {member.specialties.map((spec) => (
                    <span key={spec} className="text-xs bg-teal-500/20 text-teal-400 px-2 py-1 rounded">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BarbershopLayout>
  )
}
