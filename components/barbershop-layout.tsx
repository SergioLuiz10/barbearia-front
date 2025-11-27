"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { Scissors, Menu, X, LogOut, Home, Wrench, Users, ImageIcon, Bell, MessageCircle } from "lucide-react"

export function BarbershopLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (!user || user.role !== "barbershop") {
    return null
  }

  const navItems = [
    { href: "/barbershop", label: "Home", icon: Home },
    { href: "/barbershop/profile", label: "Perfil", icon: Users },
    { href: "/barbershop/services", label: "Serviços", icon: Wrench },
    { href: "/barbershop/team", label: "Equipe", icon: Users },
    { href: "/barbershop/gallery", label: "Galeria", icon: ImageIcon },
    { href: "/barbershop/notifications", label: "Notificações", icon: Bell },
    { href: "/barbershop/chat", label: "Chat", icon: MessageCircle },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-700">
        <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/barbershop" className="flex items-center gap-2">
            <Scissors className="w-8 h-8 text-teal-500" />
            <span className="text-xl font-bold text-white hidden sm:inline">Your Barber - Dono</span>
          </Link>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 hover:bg-slate-800 rounded-lg">
            {mobileOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </button>

          <div className="hidden md:flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-slate-400">Gerenciador</p>
              <p className="text-white font-semibold">{user.name}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-700 bg-slate-800 max-h-96 overflow-y-auto">
            <nav className="p-4 space-y-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                      pathname === item.href ? "bg-teal-500/20 text-teal-400" : "text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </button>
                </Link>
              ))}
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 rounded-lg flex items-center gap-2 text-red-400 hover:bg-red-500/20 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Sair
              </button>
            </nav>
          </div>
        )}
      </header>

      <div className="flex flex-col md:flex-row">
        {/* Sidebar - Desktop */}
        <aside className="hidden md:block w-64 bg-slate-900 border-r border-slate-700 sticky top-20 h-screen overflow-y-auto">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <button
                  className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                    pathname === item.href ? "bg-teal-500/20 text-teal-400" : "text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </button>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
