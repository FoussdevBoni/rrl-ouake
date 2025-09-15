import { useEffect, useState, useCallback } from "react"
import { WordPressService } from "../services/wordpress"
import { Announcement } from "../utils/database"



export function useAnnouncement(slug: string) {
  const [announcement, setAnnouncement] = useState<Announcement | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  const fetchAnnouncement = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await WordPressService.getAnnouncement(slug)

      if (!data) {
        setError("Annonce non trouvée")
        setAnnouncement(null)
        return
      }

      setAnnouncement(data)
    } catch (err) {
      setError("Annonce non trouvée")
      setAnnouncement(null)
    } finally {
      setLoading(false)
    }
  }, [slug])

  useEffect(() => {
    if (slug) {
      fetchAnnouncement()
    }
  }, [slug, fetchAnnouncement])

  return { announcement, error, loading, refetch: fetchAnnouncement }
}
