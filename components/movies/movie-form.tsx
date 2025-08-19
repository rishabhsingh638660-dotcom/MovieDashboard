"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, X, Loader2 } from "lucide-react"
import type { Movie } from "@/lib/movies"

interface MovieFormProps {
  movieId?: string
}

export function MovieForm({ movieId }: MovieFormProps) {
  const [title, setTitle] = useState("")
  const [publishingYear, setPublishingYear] = useState("")
  const [poster, setPoster] = useState<File | null>(null)
  const [posterPreview, setPosterPreview] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingMovie, setIsLoadingMovie] = useState(!!movieId)
  const [error, setError] = useState("")
  const [fieldErrors, setFieldErrors] = useState<{ title?: string; year?: string; poster?: string }>({})
  const router = useRouter()

  const isEditing = !!movieId

  useEffect(() => {
    if (isEditing && movieId) {
      fetchMovie(movieId)
    }
  }, [isEditing, movieId])

  const fetchMovie = async (id: string) => {
    try {
      setIsLoadingMovie(true)
      const response = await fetch(`/api/movies/${id}`, {
        credentials: "include",
      })

      if (!response.ok) {
        throw new Error("Failed to fetch movie")
      }

      const movie: Movie = await response.json()
      setTitle(movie.title)
      setPublishingYear(movie.publishingYear.toString())
      setPosterPreview(movie.poster)
    } catch (err) {
      setError("Failed to load movie data")
    } finally {
      setIsLoadingMovie(false)
    }
  }

  const handlePosterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setFieldErrors((prev) => ({ ...prev, poster: "Image size must be less than 5MB" }))
        return
      }

      if (!file.type.startsWith("image/")) {
        setFieldErrors((prev) => ({ ...prev, poster: "Please select a valid image file" }))
        return
      }

      setPoster(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setPosterPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
      setFieldErrors((prev) => ({ ...prev, poster: undefined }))
    }
  }

  const removePoster = () => {
    setPoster(null)
    setPosterPreview("")
    setFieldErrors((prev) => ({ ...prev, poster: undefined }))
  }

  const validateForm = () => {
    const errors: { title?: string; year?: string; poster?: string } = {}

    if (!title.trim()) {
      errors.title = "Movie title is required"
    } else if (title.trim().length < 2) {
      errors.title = "Movie title must be at least 2 characters long"
    }

    if (!publishingYear.trim()) {
      errors.year = "Publishing year is required"
    } else {
      const year = Number.parseInt(publishingYear)
      if (isNaN(year) || year < 1800 || year > new Date().getFullYear() + 10) {
        errors.year = "Please enter a valid publishing year"
      }
    }

    if (!posterPreview && !isEditing) {
      errors.poster = "Movie poster is required"
    }

    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    try {
      const formData = new FormData()
      formData.append("title", title.trim())
      formData.append("publishingYear", publishingYear)
      if (poster) {
        formData.append("poster", poster)
      }

      const url = isEditing ? `/api/movies/${movieId}` : "/api/movies"
      const method = isEditing ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        credentials: "include",
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to save movie")
      }

      router.push("/movies")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save movie")
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    router.push("/movies")
  }

  if (isLoadingMovie) {
    return (
      <Card className="bg-white border-slate-200">
        <CardContent className="p-8">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-slate-600" />
              <p className="text-slate-600">Loading movie data...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-white border-slate-200">
      <CardHeader>
        <CardTitle className="text-xl text-slate-900">{isEditing ? "Edit Movie" : "Create New Movie"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="title" className="text-slate-700">
              Title
            </Label>
            <Input
              id="title"
              type="text"
              placeholder="Enter movie title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                if (fieldErrors.title) {
                  setFieldErrors((prev) => ({ ...prev, title: undefined }))
                }
              }}
              className={`bg-white border-slate-300 focus:border-slate-500 ${
                fieldErrors.title ? "border-red-500 focus:border-red-500" : ""
              }`}
              disabled={isLoading}
            />
            {fieldErrors.title && <p className="text-sm text-red-600">{fieldErrors.title}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="year" className="text-slate-700">
              Publishing Year
            </Label>
            <Input
              id="year"
              type="number"
              placeholder="Enter publishing year"
              value={publishingYear}
              onChange={(e) => {
                setPublishingYear(e.target.value)
                if (fieldErrors.year) {
                  setFieldErrors((prev) => ({ ...prev, year: undefined }))
                }
              }}
              className={`bg-white border-slate-300 focus:border-slate-500 ${
                fieldErrors.year ? "border-red-500 focus:border-red-500" : ""
              }`}
              disabled={isLoading}
              min="1800"
              max={new Date().getFullYear() + 10}
            />
            {fieldErrors.year && <p className="text-sm text-red-600">{fieldErrors.year}</p>}
          </div>

          <div className="space-y-2">
            <Label className="text-slate-700">Movie Poster</Label>

            {posterPreview ? (
              <div className="relative inline-block">
                <img
                  src={posterPreview || "/placeholder.svg"}
                  alt="Movie poster preview"
                  className="w-48 h-72 object-cover rounded-lg border border-slate-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = "/abstract-movie-poster.png"
                  }}
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={removePoster}
                  className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-red-100 hover:bg-red-200 text-red-700 p-0"
                  disabled={isLoading}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center hover:border-slate-400 transition-colors relative ${
                  fieldErrors.poster ? "border-red-300" : "border-slate-300"
                }`}
              >
                <Upload className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <div className="space-y-2">
                  <p className="text-slate-600">Drop an image here, or click to select</p>
                  <p className="text-sm text-slate-500">PNG, JPG up to 5MB</p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePosterChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={isLoading}
                />
              </div>
            )}
            {fieldErrors.poster && <p className="text-sm text-red-600">{fieldErrors.poster}</p>}
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1 bg-slate-900 hover:bg-slate-800 text-white" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  {isEditing ? "Updating..." : "Creating..."}
                </>
              ) : isEditing ? (
                "Update"
              ) : (
                "Submit"
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50 bg-transparent"
              disabled={isLoading}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
