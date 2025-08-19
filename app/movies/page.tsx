import { MoviesList } from "@/components/movies/movies-list"
import { MovieHeader } from "@/components/movies/movie-header"
import { AuthGuard } from "@/components/auth/auth-guard"

export default function MoviesPage() {
  return (
    <AuthGuard requireAuth={true}>
      <div className="min-h-screen bg-slate-50">
        <MovieHeader />
        <main className="container mx-auto px-4 py-8">
          <MoviesList />
        </main>
      </div>
    </AuthGuard>
  )
}
