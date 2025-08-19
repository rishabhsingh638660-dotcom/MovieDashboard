"use client"

import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { useApp } from "@/contexts/app-context"
import { useTranslation } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Plus, LogOut, User, BarChart3 } from "lucide-react"

export function MovieHeader() {
  const { user, logout } = useAuth()
  const { settings } = useApp()
  const { t } = useTranslation(settings.language)
  const router = useRouter()

  const handleLogout = () => {
    logout()
  }

  const handleAddMovie = () => {
    router.push("/movies/create")
  }

  const handleDashboard = () => {
    router.push("/movies/dashboard")
  }

  return (
    <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{t("nav.movies")}</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              {user?.name ? t("nav.welcome", { name: user.name }) : t("nav.manageCollection")}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={handleDashboard}
              className="border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 bg-transparent"
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Dashboard
            </Button>

            <Button
              onClick={handleAddMovie}
              className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900"
            >
              <Plus className="h-4 w-4 mr-2" />
              {t("nav.addMovie")}
            </Button>

            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <User className="h-4 w-4" />
              <span>{user?.email}</span>
            </div>

            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 bg-transparent"
            >
              <LogOut className="h-4 w-4 mr-2" />
              {t("nav.logout")}
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
