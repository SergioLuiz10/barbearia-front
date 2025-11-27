"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { BarbershopLayout } from "@/components/barbershop-layout"
import type { Notification } from "@/types"
import { Bell, Check } from "lucide-react"

export default function BarbershopNotifications() {
  const { user } = useAuth()
  const router = useRouter()
  const [notifications, setNotifications] = useState<Notification[]>([])

  useEffect(() => {
    if (!user || user.role !== "barbershop") {
      router.push("/auth/barbershop/register")
      return
    }

    const notifs = JSON.parse(localStorage.getItem("notifications") || "[]")
    const barbershopNotifs = notifs.filter((n: Notification) => n.barbershopId === user.id)
    setNotifications(
      barbershopNotifs.sort(
        (a: Notification, b: Notification) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      ),
    )
  }, [user, router])

  const markAsRead = (id: string) => {
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    setNotifications(updated)

    const all = JSON.parse(localStorage.getItem("notifications") || "[]")
    const updatedAll = all.map((n: Notification) => (n.id === id ? { ...n, read: true } : n))
    localStorage.setItem("notifications", JSON.stringify(updatedAll))
  }

  if (!user) return null

  return (
    <BarbershopLayout>
      <div>
        <h1 className="text-3xl font-bold text-white mb-8">Notificações</h1>

        {notifications.length === 0 ? (
          <div className="text-center py-12 bg-slate-800 rounded-lg border border-slate-700">
            <Bell className="w-16 h-16 text-slate-500 mx-auto mb-4" />
            <p className="text-slate-400">Nenhuma notificação</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className={`p-4 rounded-lg border transition-colors ${
                  notif.read ? "bg-slate-800 border-slate-700" : "bg-teal-500/10 border-teal-500/30"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className={`font-semibold ${notif.read ? "text-slate-300" : "text-white"}`}>{notif.message}</p>
                    <p className="text-slate-400 text-sm mt-1">{new Date(notif.date).toLocaleString()}</p>
                  </div>

                  {!notif.read && (
                    <button
                      onClick={() => markAsRead(notif.id)}
                      className="ml-4 p-2 hover:bg-slate-700 rounded-lg text-teal-400 transition-colors"
                    >
                      <Check className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </BarbershopLayout>
  )
}
