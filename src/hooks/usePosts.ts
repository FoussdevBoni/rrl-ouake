import { useEffect, useState, useCallback } from 'react'
import { Post } from '../utils/database'
import { WordPressService } from '../services/wordpress'

interface Props {
  category?: number
  withAnnouncements?: boolean
  withCategories?: boolean
}

export default function usePosts({ category, withAnnouncements, withCategories }: Props) {
  const [posts, setPosts] = useState<Post[]>([])
  const [announcements, setAnnouncements] = useState<Post[]>([])
  const [categories, setCategories] = useState<any[]>([]) // à typer si tu as un type Category
  const [error, setError] = useState<Error | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  const getPosts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const promises: Promise<any>[] = [
        WordPressService.getPosts({
          per_page: 10,
          ...(category ? { categories: category } : {})
        })
      ]

      if (withAnnouncements) {
        promises.push(WordPressService.getAnnouncements(true))
      }
      if (withCategories) {
        promises.push(WordPressService.getCategories(4))
      }

      const results = await Promise.all(promises)

      // mapping dynamique selon ce qui a été demandé
      setPosts(results[0])
      if (withAnnouncements) {
        setAnnouncements(results[1])
      }
      if (withCategories) {
        // si annonces activées ET catégories activées -> catégories est en position [2]
        setCategories(withAnnouncements ? results[2] : results[1])
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err)
      } else {
        setError(new Error('Unknown error'))
      }
    } finally {
      setLoading(false)
    }
  }, [category, withAnnouncements, withCategories])

  useEffect(() => {
    getPosts()
  }, [getPosts])

  return { posts, announcements, categories, loading, error, refetch: getPosts }
}
