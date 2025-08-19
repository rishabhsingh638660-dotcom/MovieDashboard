"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

interface AppSettings {
  theme: "light" | "dark"
  language: "en" | "es" | "fr"
  viewMode: "grid" | "list"
  moviesPerPage: number
}

interface AppStats {
  totalMovies: number
  moviesByDecade: Record<string, number>
  averageYear: number
  oldestMovie: number
  newestMovie: number
}

interface AppContextType {
  settings: AppSettings
  stats: AppStats
  updateSettings: (settings: Partial<AppSettings>) => void
  refreshStats: () => void
  isLoading: boolean
}

const defaultSettings: AppSettings = {
  theme: "light",
  language: "en",
  viewMode: "grid",
  moviesPerPage: 8,
}

const defaultStats: AppStats = {
  totalMovies: 0,
  moviesByDecade: {},
  averageYear: 0,
  oldestMovie: 0,
  newestMovie: 0,
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings)
  const [stats, setStats] = useState<AppStats>(defaultStats)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Load settings from localStorage
    const savedSettings = localStorage.getItem("moviedb-settings")
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings)
        setSettings({ ...defaultSettings, ...parsed })
      } catch (error) {
        console.error("Failed to parse saved settings:", error)
      }
    }

    // Apply theme
    document.documentElement.classList.toggle("dark", settings.theme === "dark")
  }, [])

  useEffect(() => {
    // Save settings to localStorage
    localStorage.setItem("moviedb-settings", JSON.stringify(settings))

    // Apply theme
    document.documentElement.classList.toggle("dark", settings.theme === "dark")
  }, [settings])

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }))
  }

  const refreshStats = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/movies/stats", {
        credentials: "include",
      })

      if (response.ok) {
        const newStats = await response.json()
        setStats(newStats)
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    refreshStats()
  }, [])

  return (
    <AppContext.Provider
      value={{
        settings,
        stats,
        updateSettings,
        refreshStats,
        isLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
