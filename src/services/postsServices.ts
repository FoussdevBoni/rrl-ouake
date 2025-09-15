import axios from 'axios'
import { WP_API } from '../utils/constantes'

export const postsService = {
  async getPosts() {
    try {
      const response = await axios.get(`${WP_API}/posts?_embed`)
      return response.data
    } catch (error) {
      console.error("Erreur getPosts :", error)
      return []
    }
  },

  async getPostsByCategory(slug: string) {
    try {
      const categoryRes = await axios.get(`${WP_API}/categories?slug=${slug}`)
      const category = categoryRes.data
      if (!category[0]) return []
      const postsRes = await axios.get(`${WP_API}/posts?categories=${category[0].id}&_embed`)
      return postsRes.data
    } catch (error) {
      console.error(`Erreur getPostsByCategory(${slug}) :`, error)
      return []
    }
  },

  async getPostBySlug(slug: string) {
    try {
      const res = await axios.get(`${WP_API}/posts?slug=${slug}&_embed`)
      return res.data[0] || null
    } catch (error) {
      console.error(`Erreur getPostBySlug(${slug}) :`, error)
      return null
    }
  }
}
