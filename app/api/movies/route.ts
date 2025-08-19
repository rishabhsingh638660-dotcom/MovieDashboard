import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { getMovies, createMovie, validateMovieData } from "@/lib/movies"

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

    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "8")
    const search = searchParams.get("search") || ""

    const result = await getMovies(userId, page, limit, search)
    return NextResponse.json(result)
  } catch (error) {
    console.error("Get movies error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = await getUserIdFromRequest()
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const title = formData.get("title") as string
    const publishingYear = Number.parseInt(formData.get("publishingYear") as string)
    const poster = formData.get("poster") as File

    const movieData = { title, publishingYear, poster }
    const validation = validateMovieData(movieData)

    if (!validation.isValid) {
      return NextResponse.json({ error: validation.errors[0] }, { status: 400 })
    }

    const movie = await createMovie(movieData, userId)
    return NextResponse.json(movie, { status: 201 })
  } catch (error) {
    console.error("Create movie error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
