import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

// Mock user database - in real app this would be a proper database
const MOCK_USERS = [
  { id: "1", email: "admin@moviedb.com", name: "Admin User" },
  { id: "2", email: "user@moviedb.com", name: "Regular User" },
]

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const authToken = cookieStore.get("auth-token")

    if (!authToken) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    // Find user by token (in real app, this would be a proper JWT verification)
    const user = MOCK_USERS.find((u) => u.id === authToken.value)

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 401 })
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error("Auth check error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
