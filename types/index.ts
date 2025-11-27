export interface User {
  id: string
  email: string
  name: string
  role: "client" | "barbershop"
  password?: string
  birthDate?: string
  preferences?: string[]
}

export interface Barbershop {
  id: string
  name: string
  cnpj: string
  phone: string
  address: string
  description?: string
  image?: string
  plan: "monthly" | "annual"
  services: Service[]
  team: TeamMember[]
}

export interface Service {
  id: string
  name: string
  price: number
  duration: number
  description?: string
  available: boolean
  unavailableReason?: string
}

export interface TeamMember {
  id: string
  name: string
  role: "barber" | "attendant"
  specialties: string[]
  image?: string
}

export interface Appointment {
  id: string
  clientId: string
  barbershopId: string
  serviceId: string
  barberId: string
  date: string
  time: string
  status: "scheduled" | "completed" | "cancelled"
  clientName?: string
  serviceName?: string
  barberName?: string
}

export interface Feedback {
  id: string
  appointmentId: string
  clientId: string
  rating: number
  comment: string
}

export interface Notification {
  id: string
  barbershopId: string
  type: "appointment" | "cancellation" | "feedback"
  message: string
  date: string
  read: boolean
}
