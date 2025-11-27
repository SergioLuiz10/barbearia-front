"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { ClientLayout } from "@/components/client-layout"
import type { Appointment } from "@/types"
import Link from "next/link"
import { Calendar, Clock, Trash2 } from "lucide-react"

export default function ClientAppointments() {
  const { user } = useAuth()
  const router = useRouter()
  const [appointments, setAppointments] = useState<Appointment[]>([])

  useEffect(() => {
    if (!user || user.role !== "client") {
      router.push("/auth/client/login")
      return
    }

    const appts = JSON.parse(localStorage.getItem("appointments") || "[]")
    const clientAppts = appts.filter((a: Appointment) => a.clientId === user.id)
    setAppointments(clientAppts)
  }, [user, router])

  const cancelAppointment = (id: string) => {
    if (!confirm("Tem certeza que deseja cancelar?")) return

    const appts = appointments.map((a) => (a.id === id ? { ...a, status: "cancelled" as const } : a))
    setAppointments(appts)
    localStorage.setItem("appointments", JSON.stringify(appts))
  }

  if (!user) return null

  return (
    <ClientLayout>
      <div>
        <h1 className="text-3xl font-bold text-white mb-8">Meus Agendamentos</h1>

        {appointments.length === 0 ? (
          <div className="text-center py-12 bg-slate-800 rounded-lg border border-slate-700">
            <Calendar className="w-16 h-16 text-slate-500 mx-auto mb-4" />
            <p className="text-slate-400 mb-4">Nenhum agendamento ainda</p>
            <Link href="/client/book">
              <button className="px-6 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors">
                Agendar Agora
              </button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((apt) => (
              <Link key={apt.id} href={`/client/appointments/${apt.id}`}>
                <div className="p-6 bg-slate-800 border border-slate-700 rounded-lg hover:border-teal-500 cursor-pointer transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{apt.serviceName}</h3>
                      <p className="text-slate-400">{apt.barberName}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        apt.status === "scheduled"
                          ? "bg-blue-500/20 text-blue-400"
                          : apt.status === "completed"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {apt.status === "scheduled" ? "Agendado" : apt.status === "completed" ? "Concluído" : "Cancelado"}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 text-slate-300">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-teal-400" />
                      <span>{apt.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-teal-400" />
                      <span>{apt.time}</span>
                    </div>
                  </div>

                  {apt.status === "scheduled" && (
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        cancelAppointment(apt.id)
                      }}
                      className="mt-4 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors flex items-center gap-2 text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                      Cancelar
                    </button>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </ClientLayout>
  )
}
