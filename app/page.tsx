"use client"
import Link from "next/link"
import { Scissors } from "lucide-react"

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scissors className="w-8 h-8 text-teal-500" />
            <span className="text-2xl font-bold text-white">Your Barber</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col items-center justify-center text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 text-balance">
          O seu barber shop, <span className="text-teal-500">conectado</span>
        </h1>
        <p className="text-xl text-slate-300 mb-12 max-w-2xl text-balance">
          Agende seus cortes, gerencie seu negócio e ofereça a melhor experiência para seus clientes.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/auth/client/login">
            <button className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors">
              Sou Cliente
            </button>
          </Link>
          <Link href="/auth/barbershop/register">
            <button className="px-8 py-4 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors border border-slate-600">
              Sou Dono de Barbearia
            </button>
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-3 gap-8">
        <div className="p-6 bg-slate-800 rounded-lg border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-2">Fácil Agendamento</h3>
          <p className="text-slate-300">Escolha serviço, barbeiro e horário em poucos cliques.</p>
        </div>
        <div className="p-6 bg-slate-800 rounded-lg border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-2">Gestão Completa</h3>
          <p className="text-slate-300">Controle agenda, equipe, serviços e feedback dos clientes.</p>
        </div>
        <div className="p-6 bg-slate-800 rounded-lg border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-2">Sempre Conectado</h3>
          <p className="text-slate-300">Receba notificações em tempo real de agendamentos e cancelamentos.</p>
        </div>
      </div>
    </div>
  )
}
