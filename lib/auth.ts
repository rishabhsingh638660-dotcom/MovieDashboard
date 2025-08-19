export interface User {
  id: string
  email: string
  name?: string
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

// Mock user database - in real app this would be a proper database
const MOCK_USERS = [
  { id: "1", email: "admin@moviedb.com", password: "Password123", name: "Admin User" },
  { id: "2", email: "user@moviedb.com", password: "Password123", name: "Regular User" },
]

export async function authenticateUser(email: string, password: string): Promise<User | null> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const user = MOCK_USERS.find((u) => u.email === email && u.password === password)
  if (user) {
    return { id: user.id, email: user.email, name: user.name }
  }
  return null
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePassword(password: string): { isValid: boolean; message?: string } {
console.log("s")
  if (password.length < 6) {
    return { isValid: false, message: "Password must be at least 6 characters long" }
  }
  if (!/(?=.*[a-z])(?=.*[A-Z])/.test(password)) {
    return { isValid: false, message: "Password must contain at least one uppercase and lowercase letter" }
  }
  return { isValid: true }
}
