import { MovieForm } from "@/components/movies/movie-form"
import { MovieHeader } from "@/components/movies/movie-header"
import { AuthGuard } from "@/components/auth/auth-guard"

interface EditMoviePageProps {
  params: {
    id: string
  }
}

export default function EditMoviePage({ params }: EditMoviePageProps) {
  return (
    <AuthGuard requireAuth={true}>
      <div className="min-h-screen bg-slate-50">
        <MovieHeader />
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Edit movie</h1>
            <MovieForm movieId={params.id} />
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
