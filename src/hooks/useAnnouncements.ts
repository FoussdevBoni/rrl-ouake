import { useEffect, useState, useCallback } from "react"
import { WordPressService } from "../services/wordpress"
import { Announcement } from "../utils/database"



export function useAnnouncements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  const fetchAnnouncements = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await WordPressService.getAnnouncements()
      setAnnouncements(data)
    } catch (err) {
      setError("Impossible de charger les annonces")
      setAnnouncements([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAnnouncements()
  }, [fetchAnnouncements])

  return { announcements, error, loading, refetch: fetchAnnouncements }
}
