"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { ClientLayout } from "@/components/client-layout"
import { Calendar, Scissors, MapPin } from "lucide-react"
import Link from "next/link"
import type { Barbershop, Appointment } from "@/types"

export default function ClientHome() {
  const { user } = useAuth()
  const router = useRouter()
  const [barbershops, setBarbershops] = useState<Barbershop[]>([])
  const [appointments, setAppointments] = useState<Appointment[]>([])

  useEffect(() => {
    if (!user || user.role !== "client") {
      router.push("/auth/client/login")
      return
    }

    const bs = JSON.parse(localStorage.getItem("barbershops") || "[]")
    setBarbershops(bs)

    const appts = JSON.parse(localStorage.getItem("appointments") || "[]")
    const clientAppts = appts.filter((a: Appointment) => a.clientId === user.id)
    setAppointments(clientAppts.slice(0, 3))
  }, [user, router])

  return (
    <ClientLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-teal-500/20 to-slate-800 border border-teal-500/30 rounded-lg p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Bem-vindo, {user?.name}!</h1>
          <p className="text-slate-300 mb-4">Agende seu próximo corte em uma das nossas barbearias parceiras.</p>
          <Link href="/client/book">
            <button className="px-6 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Agendar Agora
            </button>
          </Link>
        </div>

        {/* Recent Appointments */}
        {appointments.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Seus Agendamentos</h2>
            <div className="grid gap-4">
              {appointments.map((apt) => (
                <Link key={apt.id} href={`/client/appointments/${apt.id}`}>
                  <div className="p-4 bg-slate-800 border border-slate-700 rounded-lg hover:border-teal-500 transition-colors cursor-pointer">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-white font-semibold">{apt.serviceName}</h3>
                        <p className="text-slate-400 text-sm flex items-center gap-1 mt-1">
                          <Calendar className="w-4 h-4" />
                          {apt.date} às {apt.time}
                        </p>
                        <p className="text-slate-400 text-sm">{apt.barberName}</p>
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
                        {apt.status === "scheduled"
                          ? "Agendado"
                          : apt.status === "completed"
                            ? "Concluído"
                            : "Cancelado"}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Barbershops */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Barbearias Parceiras</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {barbershops.map((bs) => (
              <div
                key={bs.id}
                className="p-6 bg-slate-800 border border-slate-700 rounded-lg hover:border-teal-500 transition-colors"
              >
                <h3 className="text-xl font-bold text-white mb-2">{bs.name}</h3>
                <p className="text-slate-400 text-sm flex items-center gap-1 mb-3">
                  <MapPin className="w-4 h-4" />
                  {bs.address}
                </p>
                <div className="mb-4">
                  <p className="text-slate-300 text-sm font-semibold mb-2">Serviços:</p>
                  <div className="flex flex-wrap gap-2">
                    {bs.services.slice(0, 3).map((s) => (
                      <span key={s.id} className="px-2 py-1 bg-teal-500/20 text-teal-400 text-xs rounded-md">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
                <Link href="/client/book">
                  <button className="w-full px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-md transition-colors flex items-center justify-center gap-2">
                    <Scissors className="w-4 h-4" />
                    Agendar
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ClientLayout>
  )
}
