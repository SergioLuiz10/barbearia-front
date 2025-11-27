"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { BarbershopLayout } from "@/components/barbershop-layout"
import type { Appointment, Notification } from "@/types"
import { Calendar, Clock, AlertCircle, Bell } from "lucide-react"

export default function BarbershopHome() {
  const { user } = useAuth()
  const router = useRouter()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])

  useEffect(() => {
    if (!user || user.role !== "barbershop") {
      router.push("/auth/barbershop/register")
      return
    }

    const appts = JSON.parse(localStorage.getItem("appointments") || "[]")
    const barbershopAppts = appts.filter((a: Appointment) => a.barbershopId === user.id)
    setAppointments(barbershopAppts)

    const notifs = JSON.parse(localStorage.getItem("notifications") || "[]")
    const barbershopNotifs = notifs.filter((n: Notification) => n.barbershopId === user.id)
    setNotifications(barbershopNotifs)
  }, [user, router])

  const todayAppointments = appointments.filter((a) => {
    const today = new Date().toISOString().split("T")[0]
    return a.date === today && a.status === "scheduled"
  })

  return (
    <BarbershopLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-teal-500/20 to-slate-800 border border-teal-500/30 rounded-lg p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Bem-vindo, {user?.name}!</h1>
          <p className="text-slate-300">Gerencie seus agendamentos e serviços.</p>
        </div>

        {/* Today's Schedule */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-teal-500" />
            Agenda de Hoje
          </h2>

          {todayAppointments.length === 0 ? (
            <div className="p-6 bg-slate-800 border border-slate-700 rounded-lg text-center">
              <p className="text-slate-400">Nenhum agendamento para hoje</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayAppointments.map((apt) => (
                <div key={apt.id} className="p-4 bg-slate-800 border border-slate-700 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-white font-semibold">{apt.clientName}</h3>
                      <p className="text-slate-400 text-sm">{apt.serviceName}</p>
                    </div>
                    <div className="flex items-center gap-2 text-teal-400">
                      <Clock className="w-4 h-4" />
                      <span className="font-semibold">{apt.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Notifications */}
        {notifications.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Bell className="w-6 h-6 text-teal-500" />
              Notificações Recentes
            </h2>
            <div className="space-y-3">
              {notifications.slice(0, 5).map((notif) => (
                <div key={notif.id} className="p-4 bg-slate-800 border border-slate-700 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-teal-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white">{notif.message}</p>
                      <p className="text-slate-400 text-sm mt-1">{new Date(notif.date).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
            <p className="text-slate-400 text-sm mb-1">Total de Agendamentos</p>
            <p className="text-3xl font-bold text-teal-500">{appointments.length}</p>
          </div>
          <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
            <p className="text-slate-400 text-sm mb-1">Agendados para Hoje</p>
            <p className="text-3xl font-bold text-blue-500">{todayAppointments.length}</p>
          </div>
          <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
            <p className="text-slate-400 text-sm mb-1">Notificações Novas</p>
            <p className="text-3xl font-bold text-yellow-500">{notifications.filter((n) => !n.read).length}</p>
          </div>
        </div>
      </div>
    </BarbershopLayout>
  )
}
