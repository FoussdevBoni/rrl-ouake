import { useEffect, useState, useCallback } from "react"
import { Post } from "../utils/database"
import { WordPressService } from "../services/wordpress"


export function usePost(slug: string) {
  const [post, setPost] = useState<Post | null>(null)
  const [similarPosts, setSimilarPosts] = useState<Post[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  const fetchPost = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const postData: Post = await WordPressService.getPost(slug)

      if (!postData) {
        setError("Article non trouvé")
        setPost(null)
        setSimilarPosts([])
        return
      }

      setPost(postData)

      // Charger les articles similaires
      if (postData.categories?.length > 0) {
        const related = await WordPressService.getPosts({
          categorie: postData.categories[0],
        })

        const filtered = related.filter((item: Post) => item.id !== postData.id)
        setSimilarPosts(filtered)
      } else {
        setSimilarPosts([])
      }
    } catch (err) {
      setError("Article non trouvé")
      setPost(null)
      setSimilarPosts([])
    } finally {
      setLoading(false)
    }
  }, [slug])

  useEffect(() => {
    if (slug) {
      fetchPost()
    }
  }, [slug, fetchPost])

  return { post, similarPosts, error, loading, refetch: fetchPost }
}
