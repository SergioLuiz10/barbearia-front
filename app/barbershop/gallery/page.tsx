"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { BarbershopLayout } from "@/components/barbershop-layout"
import { ImageIcon, Plus, Trash2 } from "lucide-react"

interface Photo {
  id: string
  name: string
  url: string
}

export default function BarbershopGallery() {
  const { user } = useAuth()
  const router = useRouter()
  const [photos, setPhotos] = useState<Photo[]>([])
  const [newPhotoName, setNewPhotoName] = useState("")

  useEffect(() => {
    if (!user || user.role !== "barbershop") {
      router.push("/auth/barbershop/register")
      return
    }

    const stored = localStorage.getItem(`gallery_${user.id}`)
    if (stored) {
      setPhotos(JSON.parse(stored))
    }
  }, [user, router])

  const handleAddPhoto = () => {
    if (!newPhotoName || !user) return

    const newPhoto: Photo = {
      id: Date.now().toString(),
      name: newPhotoName,
      url: `/placeholder.svg?height=300&width=300&query=${encodeURIComponent(newPhotoName)}`,
    }

    const updated = [...photos, newPhoto]
    setPhotos(updated)
    localStorage.setItem(`gallery_${user.id}`, JSON.stringify(updated))
    setNewPhotoName("")
  }

  const handleDelete = (id: string) => {
    if (!confirm("Tem certeza?") || !user) return

    const updated = photos.filter((p) => p.id !== id)
    setPhotos(updated)
    localStorage.setItem(`gallery_${user.id}`, JSON.stringify(updated))
  }

  if (!user) return null

  return (
    <BarbershopLayout>
      <div>
        <h1 className="text-3xl font-bold text-white mb-8">Galeria</h1>

        {/* Add Photo Form */}
        <div className="mb-8 p-6 bg-slate-800 border border-slate-700 rounded-lg">
          <h2 className="text-xl font-bold text-white mb-4">Adicionar Foto</h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={newPhotoName}
              onChange={(e) => setNewPhotoName(e.target.value)}
              placeholder="Descrição da foto (ex: Corte Moderno)"
              className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button
              onClick={handleAddPhoto}
              className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Adicionar
            </button>
          </div>
        </div>

        {/* Photo Grid */}
        {photos.length === 0 ? (
          <div className="text-center py-12 bg-slate-800 rounded-lg border border-slate-700">
            <ImageIcon className="w-16 h-16 text-slate-500 mx-auto mb-4" />
            <p className="text-slate-400">Nenhuma foto na galeria</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {photos.map((photo) => (
              <div key={photo.id} className="relative group">
                <img
                  src={photo.url || "/placeholder.svg"}
                  alt={photo.name}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                  <button
                    onClick={() => handleDelete(photo.id)}
                    className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-white text-sm mt-2">{photo.name}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </BarbershopLayout>
  )
}
