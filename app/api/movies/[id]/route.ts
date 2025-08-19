import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { getMovieById, updateMovie, deleteMovie, validateMovieData } from "@/lib/movies"

async function getUserIdFromRequest(): Promise<string | null> {
  const cookieStore = await cookies()
  const authToken = cookieStore.get("auth-token")
  return authToken?.value || null
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const userId = await getUserIdFromRequest()
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const movie = await getMovieById(params.id, userId)
    if (!movie) {
      return NextResponse.json({ error: "Movie not found" }, { status: 404 })
    }

    return NextResponse.json(movie)
  } catch (error) {
    console.error("Get movie error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const userId = await getUserIdFromRequest()
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const title = formData.get("title") as string
    const publishingYear = Number.parseInt(formData.get("publishingYear") as string)
    const poster = formData.get("poster") as File | null

    const movieData = {
      id: params.id,
      title,
      publishingYear,
      ...(poster && { poster }),
    }

    const validation = validateMovieData(movieData)
    if (!validation.isValid) {
      return NextResponse.json({ error: validation.errors[0] }, { status: 400 })
    }

    const movie = await updateMovie(movieData, userId)
    if (!movie) {
      return NextResponse.json({ error: "Movie not found" }, { status: 404 })
    }

    return NextResponse.json(movie)
  } catch (error) {
    console.error("Update movie error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const userId = await getUserIdFromRequest()
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const success = await deleteMovie(params.id, userId)
    if (!success) {
      return NextResponse.json({ error: "Movie not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete movie error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
