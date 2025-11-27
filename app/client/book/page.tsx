"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { ClientLayout } from "@/components/client-layout"
import type { Barbershop, Service, TeamMember, Appointment } from "@/types"
import { ChevronLeft } from "lucide-react"

type BookingStep = "service" | "barber" | "datetime" | "confirm"

interface BookingData {
  barbershopId: string
  serviceId: string
  barberId: string
  date: string
  time: string
}

export default function BookAppointment() {
  const { user } = useAuth()
  const router = useRouter()
  const [step, setStep] = useState<BookingStep>("service")
  const [barbershops, setBarbershops] = useState<Barbershop[]>([])
  const [booking, setBooking] = useState<Partial<BookingData>>({})
  const [selectedBarbershop, setSelectedBarbershop] = useState<Barbershop | null>(null)
  const [availableTimes, setAvailableTimes] = useState<string[]>([])

  useEffect(() => {
    if (!user || user.role !== "client") {
      router.push("/auth/client/login")
      return
    }

    const bs = JSON.parse(localStorage.getItem("barbershops") || "[]")
    setBarbershops(bs)
  }, [user, router])

  const selectService = (barbershop: Barbershop, service: Service) => {
    setSelectedBarbershop(barbershop)
    setBooking({ ...booking, barbershopId: barbershop.id, serviceId: service.id })
    setStep("barber")
  }

  const selectBarber = (barber: TeamMember) => {
    setBooking({ ...booking, barberId: barber.id })
    setStep("datetime")
  }

  const generateTimes = (date: string) => {
    const times = []
    const dayOfWeek = new Date(date).getDay()
    const isWeekend = dayOfWeek === 0

    const startHour = 8
    const endHour = isWeekend || dayOfWeek === 6 ? 12 : 19

    for (let h = startHour; h < endHour; h++) {
      times.push(`${h.toString().padStart(2, "0")}:00`)
      times.push(`${h.toString().padStart(2, "0")}:30`)
    }

    return times
  }

  const handleDateChange = (date: string) => {
    setBooking({ ...booking, date })
    setAvailableTimes(generateTimes(date))
  }

  const handleSelectTime = (time: string) => {
    setBooking({ ...booking, time })
    setStep("confirm")
  }

  const confirmBooking = () => {
    if (!booking.barbershopId || !booking.serviceId || !booking.barberId || !booking.date || !booking.time) {
      return
    }

    const appointment: Appointment = {
      id: Date.now().toString(),
      clientId: user!.id,
      barbershopId: booking.barbershopId,
      serviceId: booking.serviceId,
      barberId: booking.barberId,
      date: booking.date,
      time: booking.time,
      status: "scheduled",
      clientName: user?.name,
      serviceName: selectedBarbershop?.services.find((s) => s.id === booking.serviceId)?.name,
      barberName: selectedBarbershop?.team.find((t) => t.id === booking.barberId)?.name,
    }

    const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
    appointments.push(appointment)
    localStorage.setItem("appointments", JSON.stringify(appointments))

    // Add notification to barbershop
    const notifications = JSON.parse(localStorage.getItem("notifications") || "[]")
    notifications.push({
      id: Date.now().toString(),
      barbershopId: booking.barbershopId,
      type: "appointment",
      message: `Novo agendamento de ${user?.name} para ${appointment.serviceName}`,
      date: new Date().toISOString(),
      read: false,
    })
    localStorage.setItem("notifications", JSON.stringify(notifications))

    router.push("/client/appointments")
  }

  return (
    <ClientLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Agendar Serviço</h1>
          <p className="text-slate-400">Siga os passos para agendar seu próximo corte</p>
        </div>

        {/* Step Indicator */}
        <div className="flex justify-between mb-8">
          {(["service", "barber", "datetime", "confirm"] as BookingStep[]).map((s, idx) => (
            <div key={s} className="flex items-center">
              <div
                className={`h-10 w-10 rounded-full flex items-center justify-center font-semibold ${
                  ["service", "barber", "datetime", "confirm"].indexOf(step) >= idx
                    ? "bg-teal-500 text-white"
                    : "bg-slate-700 text-slate-400"
                }`}
              >
                {idx + 1}
              </div>
              {idx < 3 && <div className="h-1 flex-1 mx-2 bg-slate-700" />}
            </div>
          ))}
        </div>

        {/* Step: Service Selection */}
        {step === "service" && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-4">Escolha o Serviço</h2>
            {barbershops.map((bs) => (
              <div key={bs.id}>
                <h3 className="text-lg font-semibold text-white mb-3 bg-slate-800 p-3 rounded-lg">{bs.name}</h3>
                <div className="space-y-2 ml-4">
                  {bs.services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => selectService(bs, service)}
                      disabled={!service.available}
                      className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                        service.available
                          ? "bg-slate-800 border-slate-700 hover:border-teal-500 cursor-pointer"
                          : "bg-slate-800/50 border-slate-700 opacity-60 cursor-not-allowed"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-white">{service.name}</p>
                          <p className="text-slate-400 text-sm">{service.description}</p>
                          {!service.available && (
                            <p className="text-red-400 text-xs mt-1">❌ {service.unavailableReason}</p>
                          )}
                        </div>
                        <p className="font-bold text-teal-400">R$ {service.price.toFixed(2)}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step: Barber Selection */}
        {step === "barber" && selectedBarbershop && (
          <div className="space-y-4">
            <button
              onClick={() => setStep("service")}
              className="text-teal-400 hover:text-teal-300 flex items-center gap-1 mb-4"
            >
              <ChevronLeft className="w-4 h-4" />
              Voltar
            </button>
            <h2 className="text-xl font-bold text-white mb-4">Escolha o Barbeiro</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {selectedBarbershop.team.map((barber) => (
                <button
                  key={barber.id}
                  onClick={() => selectBarber(barber)}
                  className="p-4 bg-slate-800 border-2 border-slate-700 hover:border-teal-500 rounded-lg text-left transition-all"
                >
                  <p className="font-semibold text-white">{barber.name}</p>
                  <p className="text-slate-400 text-sm mt-2">Especialidades:</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {barber.specialties.map((spec) => (
                      <span key={spec} className="text-xs bg-teal-500/20 text-teal-400 px-2 py-1 rounded">
                        {spec}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step: Date/Time Selection */}
        {step === "datetime" && (
          <div className="space-y-6">
            <button
              onClick={() => setStep("barber")}
              className="text-teal-400 hover:text-teal-300 flex items-center gap-1 mb-4"
            >
              <ChevronLeft className="w-4 h-4" />
              Voltar
            </button>
            <h2 className="text-xl font-bold text-white mb-4">Escolha Data e Horário</h2>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Data</label>
              <input
                type="date"
                value={booking.date || ""}
                onChange={(e) => handleDateChange(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {booking.date && availableTimes.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Horário</label>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {availableTimes.map((time) => (
                    <button
                      key={time}
                      onClick={() => handleSelectTime(time)}
                      className="p-2 bg-slate-800 hover:bg-teal-500 border border-slate-700 text-white rounded transition-all"
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step: Confirmation */}
        {step === "confirm" && selectedBarbershop && (
          <div className="space-y-6">
            <button
              onClick={() => setStep("datetime")}
              className="text-teal-400 hover:text-teal-300 flex items-center gap-1 mb-4"
            >
              <ChevronLeft className="w-4 h-4" />
              Voltar
            </button>
            <h2 className="text-xl font-bold text-white mb-4">Confirmação</h2>

            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 space-y-4">
              <div>
                <p className="text-slate-400 text-sm">Barbearia</p>
                <p className="text-white font-semibold text-lg">{selectedBarbershop.name}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-400 text-sm">Serviço</p>
                  <p className="text-white font-semibold">
                    {selectedBarbershop.services.find((s) => s.id === booking.serviceId)?.name}
                  </p>
                </div>

                <div>
                  <p className="text-slate-400 text-sm">Barbeiro</p>
                  <p className="text-white font-semibold">
                    {selectedBarbershop.team.find((t) => t.id === booking.barberId)?.name}
                  </p>
                </div>

                <div>
                  <p className="text-slate-400 text-sm">Data</p>
                  <p className="text-white font-semibold">{booking.date}</p>
                </div>

                <div>
                  <p className="text-slate-400 text-sm">Horário</p>
                  <p className="text-white font-semibold">{booking.time}</p>
                </div>
              </div>

              <div className="p-3 bg-teal-500/10 border border-teal-500/30 rounded-md">
                <p className="text-teal-400 text-sm">Tolerância de atraso: 10 minutos</p>
              </div>
            </div>

            <button
              onClick={confirmBooking}
              className="w-full px-4 py-3 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors"
            >
              Confirmar Agendamento
            </button>
          </div>
        )}
      </div>
    </ClientLayout>
  )
}
