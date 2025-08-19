import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

// Mock movie database - in real app this would be a proper database
const MOCK_MOVIES = [
  {
    id: "1",
    title: "The Shawshank Redemption",
    publishingYear: 1994,
    poster: "/shawshank-redemption-poster.png",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
    userId: "1",
  },
  {
    id: "2",
    title: "The Godfather",
    publishingYear: 1972,
    poster: "/classic-movie-poster.png",
    createdAt: "2024-01-02T00:00:00Z",
    updatedAt: "2024-01-02T00:00:00Z",
    userId: "1",
  },
  {
    id: "3",
    title: "The Dark Knight",
    publishingYear: 2008,
    poster: "/dark-knight-poster.png",
    createdAt: "2024-01-03T00:00:00Z",
    updatedAt: "2024-01-03T00:00:00Z",
    userId: "1",
  },
  {
    id: "4",
    title: "Pulp Fiction",
    publishingYear: 1994,
    poster: "/pulp-fiction-poster.png",
    createdAt: "2024-01-04T00:00:00Z",
    updatedAt: "2024-01-04T00:00:00Z",
    userId: "1",
  },
]

async function getUserIdFromRequest(): Promise<string | null> {
  const cookieStore = await cookies()
  const authToken = cookieStore.get("auth-token")
  return authToken?.value || null
}

export async function GET(request: NextRequest) {
  try {
    const userId = await getUserIdFromRequest()
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    const userMovies = MOCK_MOVIES.filter((movie) => movie.userId === userId)

    if (userMovies.length === 0) {
      return NextResponse.json({
        totalMovies: 0,
        moviesByDecade: {},
        averageYear: 0,
        oldestMovie: 0,
        newestMovie: 0,
      })
    }

    const years = userMovies.map((movie) => movie.publishingYear)
    const totalMovies = userMovies.length
    const averageYear = Math.round(years.reduce((sum, year) => sum + year, 0) / totalMovies)
    const oldestMovie = Math.min(...years)
    const newestMovie = Math.max(...years)

    // Group movies by decade
    const moviesByDecade: Record<string, number> = {}
    userMovies.forEach((movie) => {
      const decade = `${Math.floor(movie.publishingYear / 10) * 10}s`
      moviesByDecade[decade] = (moviesByDecade[decade] || 0) + 1
    })

    return NextResponse.json({
      totalMovies,
      moviesByDecade,
      averageYear,
      oldestMovie,
      newestMovie,
    })
  } catch (error) {
    console.error("Get movie stats error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
