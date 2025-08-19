import { MovieHeader } from "@/components/movies/movie-header"
import { MovieDashboard } from "@/components/movies/movie-dashboard"
import { SettingsPanel } from "@/components/settings/settings-panel"
import { AuthGuard } from "@/components/auth/auth-guard"

export default function DashboardPage() {
  return (
    <AuthGuard requireAuth={true}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <MovieHeader />
        <main className="container mx-auto px-4 py-8">
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">Dashboard</h1>
              <p className="text-slate-600 dark:text-slate-400">Overview of your movie collection</p>
            </div>

            <MovieDashboard />

            <SettingsPanel />
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
