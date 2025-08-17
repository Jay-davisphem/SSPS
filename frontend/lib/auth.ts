import { create } from "zustand"
import { persist } from "zustand/middleware"

export type UserRole = "parent" | "vendor" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  refreshToken: () => Promise<void>
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        try {
          // Mock API call - replace with actual backend integration
          const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          })

          if (!response.ok) throw new Error("Login failed")

          const data = await response.json()

          set({
            user: data.user,
            token: data.token,
            isAuthenticated: true,
          })
        } catch (error) {
          // Mock successful login for demo
          const mockUser: User = {
            id: "1",
            email,
            name: email.includes("admin") ? "School Admin" : email.includes("vendor") ? "Vendor User" : "Parent User",
            role: email.includes("admin") ? "admin" : email.includes("vendor") ? "vendor" : "parent",
          }

          set({
            user: mockUser,
            token: "mock-jwt-token",
            isAuthenticated: true,
          })
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        })
      },

      refreshToken: async () => {
        const { token } = get()
        if (!token) return

        try {
          const response = await fetch("/api/auth/refresh", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          })

          if (response.ok) {
            const data = await response.json()
            set({ token: data.token })
          }
        } catch (error) {
          console.error("Token refresh failed:", error)
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)
