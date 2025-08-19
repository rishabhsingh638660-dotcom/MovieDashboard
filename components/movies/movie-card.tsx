"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { Movie } from "@/lib/movies"

interface MovieCardProps {
  movie: Movie
  viewMode: "grid" | "list"
  onDeleted?: () => void
}

export function MovieCard({ movie, viewMode, onDeleted }: MovieCardProps) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState("")

  const handleEdit = () => {
    router.push(`/movies/${movie.id}/edit`)
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    setDeleteError("")

    try {
      const response = await fetch(`/api/movies/${movie.id}`, {
        method: "DELETE",
        credentials: "include",
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to delete movie")
      }

      onDeleted?.()
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : "Failed to delete movie")
    } finally {
      setIsDeleting(false)
    }
  }

  if (viewMode === "list") {
    return (
      <Card className="bg-white border-slate-200 hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <img
              src={movie.poster || "/placeholder.svg?height=96&width=64&query=movie poster"}
              alt={movie.title}
              className="w-16 h-24 object-cover rounded-md bg-slate-100"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = "/abstract-movie-poster.png"
              }}
            />
            <div className="flex-1">
              <h3 className="font-semibold text-slate-900">{movie.title}</h3>
              <p className="text-slate-600">{movie.publishingYear}</p>
              <p className="text-sm text-slate-500 mt-1">Added {new Date(movie.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleEdit}
                className="border-slate-300 text-slate-700 hover:bg-slate-50 bg-transparent"
              >
                <Edit className="h-4 w-4" />
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-red-300 text-red-700 hover:bg-red-50 bg-transparent"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Movie</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to delete "{movie.title}"? This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  {deleteError && (
                    <Alert variant="destructive">
                      <AlertDescription>{deleteError}</AlertDescription>
                    </Alert>
                  )}
                  <AlertDialogFooter>
                    <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleDelete}
                      disabled={isDeleting}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      {isDeleting ? "Deleting..." : "Delete"}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-white border-slate-200 hover:shadow-lg transition-shadow group">
      <CardContent className="p-0">
        <div className="aspect-[3/4] relative overflow-hidden rounded-t-lg">
          <img
            src={movie.poster || "/placeholder.svg?height=400&width=300&query=movie poster"}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = "/abstract-movie-poster.png"
            }}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-1">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleEdit}
              className="bg-white/90 hover:bg-white text-slate-700"
            >
              <Edit className="h-4 w-4" />
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="secondary" size="sm" className="bg-white/90 hover:bg-white text-red-700">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Movie</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete "{movie.title}"? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                {deleteError && (
                  <Alert variant="destructive">
                    <AlertDescription>{deleteError}</AlertDescription>
                  </Alert>
                )}
                <AlertDialogFooter>
                  <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    {isDeleting ? "Deleting..." : "Delete"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-slate-900 truncate">{movie.title}</h3>
          <p className="text-slate-600 text-sm mt-1">{movie.publishingYear}</p>
          <p className="text-xs text-slate-500 mt-1">Added {new Date(movie.createdAt).toLocaleDateString()}</p>
        </div>
      </CardContent>
    </Card>
  )
}
