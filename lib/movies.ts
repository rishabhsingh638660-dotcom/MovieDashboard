export interface Movie {
  id: string
  title: string
  publishingYear: number
  poster: string
  createdAt: string
  updatedAt: string
  userId: string
}

export interface CreateMovieData {
  title: string
  publishingYear: number
  poster: File | string
}

export interface UpdateMovieData extends Partial<CreateMovieData> {
  id: string
}

// Mock movie database - in real app this would be a proper database
const MOCK_MOVIES: Movie[] = [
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

export async function getMovies(
  userId: string,
  page = 1,
  limit = 8,
  search = "",
): Promise<{
  movies: Movie[]
  total: number
  totalPages: number
}> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  let filteredMovies = MOCK_MOVIES.filter((movie) => movie.userId === userId)

  if (search) {
    filteredMovies = filteredMovies.filter(
      (movie) =>
        movie.title.toLowerCase().includes(search.toLowerCase()) || movie.publishingYear.toString().includes(search),
    )
  }

  const total = filteredMovies.length
  const totalPages = Math.ceil(total / limit)
  const startIndex = (page - 1) * limit
  const movies = filteredMovies.slice(startIndex, startIndex + limit)

  return { movies, total, totalPages }
}

export async function getMovieById(id: string, userId: string): Promise<Movie | null> {
  await new Promise((resolve) => setTimeout(resolve, 300))

  const movie = MOCK_MOVIES.find((m) => m.id === id && m.userId === userId)
  return movie || null
}

export async function createMovie(data: CreateMovieData, userId: string): Promise<Movie> {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const newMovie: Movie = {
    id: Date.now().toString(),
    title: data.title,
    publishingYear: data.publishingYear,
    poster: typeof data.poster === "string" ? data.poster : `/uploaded-${Date.now()}.jpg`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    userId,
  }

  MOCK_MOVIES.push(newMovie)
  return newMovie
}

export async function updateMovie(data: UpdateMovieData, userId: string): Promise<Movie | null> {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const movieIndex = MOCK_MOVIES.findIndex((m) => m.id === data.id && m.userId === userId)
  if (movieIndex === -1) return null

  const updatedMovie = {
    ...MOCK_MOVIES[movieIndex],
    ...data,
    poster:
      typeof data.poster === "string"
        ? data.poster
        : data.poster
          ? `/uploaded-${Date.now()}.jpg`
          : MOCK_MOVIES[movieIndex].poster,
    updatedAt: new Date().toISOString(),
  }

  MOCK_MOVIES[movieIndex] = updatedMovie
  return updatedMovie
}

export async function deleteMovie(id: string, userId: string): Promise<boolean> {
  await new Promise((resolve) => setTimeout(resolve, 500))

  const movieIndex = MOCK_MOVIES.findIndex((m) => m.id === id && m.userId === userId)
  if (movieIndex === -1) return false

  MOCK_MOVIES.splice(movieIndex, 1)
  return true
}

export function validateMovieData(data: Partial<CreateMovieData>): { isValid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!data.title?.trim()) {
    errors.push("Movie title is required")
  } else if (data.title.trim().length < 2) {
    errors.push("Movie title must be at least 2 characters long")
  }

  if (!data.publishingYear) {
    errors.push("Publishing year is required")
  } else {
    const year = Number(data.publishingYear)
    if (isNaN(year) || year < 1800 || year > new Date().getFullYear() + 10) {
      errors.push("Please enter a valid publishing year")
    }
  }

  return { isValid: errors.length === 0, errors }
}
