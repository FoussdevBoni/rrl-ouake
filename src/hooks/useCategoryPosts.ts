import { useEffect, useState, useCallback } from "react"
import { WordPressService } from "../services/wordpress"
import { Category, Post } from "../utils/database"



export function useCategoryPosts(slug: string) {
  const [posts, setPosts] = useState<Post[]>([])
  const [category, setCategory] = useState<Category | any>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const categories = await WordPressService.getCategories(4)

      if (slug === "tous") {
        const postsData = await WordPressService.getPosts({ per_page: 20 })
        setPosts(postsData)
        setCategory({ id: 0, name: "Toutes les actualités", slug: "tous" })
        return
      }

      const foundCategory = categories.find((cat: Category) => cat.slug === slug)

      if (!foundCategory) {
        setError("Catégorie non trouvée")
        setPosts([])
        setCategory(null)
        return
      }

      const postsData = await WordPressService.getPosts({
        categorie: foundCategory.id,
        per_page: 20
      })

      setPosts(postsData)
      setCategory(foundCategory)
    } catch (err) {
      setError("Erreur de chargement")
    } finally {
      setLoading(false)
    }
  }, [slug])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { posts, category, error, loading, refetch: fetchData }
}
