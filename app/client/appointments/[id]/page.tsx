"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { ClientLayout } from "@/components/client-layout"
import type { Appointment, Feedback } from "@/types"
import { ChevronLeft, Star, Send } from "lucide-react"
import Link from "next/link"

export default function AppointmentDetail() {
  const { user } = useAuth()
  const router = useRouter()
  const params = useParams()
  const [appointment, setAppointment] = useState<Appointment | null>(null)
  const [existingFeedback, setExistingFeedback] = useState<Feedback | null>(null)
  const [showFeedbackForm, setShowFeedbackForm] = useState(false)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState("")

  useEffect(() => {
    if (!user || user.role !== "client") {
      router.push("/auth/client/login")
      return
    }

    const appts = JSON.parse(localStorage.getItem("appointments") || "[]")
    const apt = appts.find((a: Appointment) => a.id === params.id)
    setAppointment(apt || null)

    const feedbacks = JSON.parse(localStorage.getItem("feedbacks") || "[]")
    const fb = feedbacks.find((f: Feedback) => f.appointmentId === params.id)
    setExistingFeedback(fb || null)

    if (apt?.status === "completed" && !fb) {
      setShowFeedbackForm(true)
    }
  }, [user, router, params.id])

  const submitFeedback = () => {
    if (!appointment || rating === 0) return

    const feedback: Feedback = {
      id: Date.now().toString(),
      appointmentId: appointment.id,
      clientId: user!.id,
      rating,
      comment,
    }

    const feedbacks = JSON.parse(localStorage.getItem("feedbacks") || "[]")
    feedbacks.push(feedback)
    localStorage.setItem("feedbacks", JSON.stringify(feedbacks))

    setExistingFeedback(feedback)
    setShowFeedbackForm(false)
  }

  if (!appointment || !user) return null

  return (
    <ClientLayout>
      <div className="max-w-2xl">
        <Link href="/client/appointments">
          <button className="text-teal-400 hover:text-teal-300 flex items-center gap-1 mb-6">
            <ChevronLeft className="w-4 h-4" />
            Voltar
          </button>
        </Link>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 md:p-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">{appointment.serviceName}</h1>
            <p className="text-slate-400">Barbeiro: {appointment.barberName}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 p-4 bg-slate-700/50 rounded-lg">
            <div>
              <p className="text-slate-400 text-sm mb-1">Data</p>
              <p className="text-white font-semibold text-lg">{appointment.date}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm mb-1">Horário</p>
              <p className="text-white font-semibold text-lg">{appointment.time}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm mb-1">Status</p>
              <p
                className={`font-semibold ${
                  appointment.status === "scheduled"
                    ? "text-blue-400"
                    : appointment.status === "completed"
                      ? "text-green-400"
                      : "text-red-400"
                }`}
              >
                {appointment.status === "scheduled"
                  ? "Agendado"
                  : appointment.status === "completed"
                    ? "Concluído"
                    : "Cancelado"}
              </p>
            </div>
          </div>

          {existingFeedback && (
            <div className="p-4 bg-teal-500/10 border border-teal-500/30 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold text-white">Sua Avaliação:</span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < existingFeedback.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-500"}`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-slate-300">{existingFeedback.comment}</p>
            </div>
          )}

          {showFeedbackForm && appointment.status === "completed" && (
            <div className="p-4 bg-slate-700/50 border border-teal-500/30 rounded-lg space-y-4">
              <h3 className="font-bold text-white">Deixe uma Avaliação</h3>

              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} onClick={() => setRating(star)} className="transition-transform hover:scale-110">
                    <Star
                      className={`w-8 h-8 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-slate-500"}`}
                    />
                  </button>
                ))}
              </div>

              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Compartilhe sua experiência (opcional)"
                className="w-full p-3 bg-slate-600 border border-slate-500 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
                rows={3}
              />

              <button
                onClick={submitFeedback}
                disabled={rating === 0}
                className="w-full px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Enviar Avaliação
              </button>
            </div>
          )}
        </div>
      </div>
    </ClientLayout>
  )
}
