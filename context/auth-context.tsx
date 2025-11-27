"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { User } from "@/types"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (userData: Partial<User>) => Promise<void>
  logout: () => void
  switchRole: (role: "client" | "barbershop") => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Seed a demo client user if not present
    const existingUsers: User[] = JSON.parse(localStorage.getItem("users") || "[]")
    const demoEmail = "cliente@test.com"
    if (!existingUsers.find((u) => u.email === demoEmail)) {
      existingUsers.push({
        id: Date.now().toString(),
        email: demoEmail,
        name: "Cliente Demo",
        role: "client",
        password: "testando",
      })
      localStorage.setItem("users", JSON.stringify(existingUsers))
    }

    // Load current user session
    const storedUser = localStorage.getItem("currentUser")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]")
    const foundUser = users.find((u) => u.email === email)
    if (!foundUser) {
      throw new Error("Usuário não encontrado")
    }
    if (foundUser.password && foundUser.password !== password) {
      throw new Error("Senha incorreta")
    }
    setUser(foundUser)
    localStorage.setItem("currentUser", JSON.stringify(foundUser))
  }

  const register = async (userData: Partial<User>) => {
    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]")
    if (userData.email && users.find((u) => u.email === userData.email)) {
      throw new Error("Email já cadastrado")
    }
    const newUser: User = {
      id: Date.now().toString(),
      email: userData.email || "",
      name: userData.name || "",
      role: userData.role || "client",
      password: (userData as any).password || "",
      ...userData,
    }
    users.push(newUser)
    localStorage.setItem("users", JSON.stringify(users))
    setUser(newUser)
    localStorage.setItem("currentUser", JSON.stringify(newUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("currentUser")
  }

  const switchRole = (role: "client" | "barbershop") => {
    if (user) {
      const updatedUser = { ...user, role }
      setUser(updatedUser)
      localStorage.setItem("currentUser", JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider")
  }
  return context
}
