import { useAuthStore } from "@/stores/authStore"
import { useEffect, useState } from "react"

export const useAuthInitializer = () => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const init = async () => {
      try {
        await useAuthStore.getState().getMe()
      } catch (e) {
      } finally {
        setLoading(false)
      }
    }

    init()
  }, [])

  return loading
}
