import { PostCard } from '../components/common/PostCard';
import { ArrowLeft, Folder, FileText, TrendingUp } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCategoryPosts } from '../hooks/useCategoryPosts';
import Loader from '../components/ui/Loader';

export const CategoryPosts = () => {
  const { slug } = useParams<{ slug: string }>()  // récupère le slug
  const {posts , category , loading} = useCategoryPosts(slug || "")
  const navigate = useNavigate()
  
  const navigateTo = (path: string) => {
   navigate(path)
  };

  if (!posts || loading) {
    return (
       <Loader />
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md mx-auto text-center bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
          <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Folder className="w-10 h-10 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Catégorie non trouvée</h1>
          <p className="text-gray-600 mb-6">Cette catégorie n'existe pas ou a été supprimée.</p>
          <button 
            onClick={() => navigateTo('/')}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-colors duration-300 mx-auto font-semibold"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Retour à l'accueil</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header avec bouton retour */}
        <div className="mb-12">
          <button
            onClick={() => navigateTo('/')}
            className="group flex items-center space-x-3 mb-8 px-4 py-3 rounded-xl bg-white shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-300"
          >
            <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
              <ArrowLeft className="w-4 h-4 text-blue-600 group-hover:-translate-x-1 transition-transform" />
            </div>
            <span className="font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">
              Retour à l'accueil
            </span>
          </button>

          {/* Hero Section */}
          <div className="bg-white rounded-2xl p-6 md:p-12 shadow-lg border border-gray-200">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4">
                <Folder className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">{category.name}</h1>
              <p className="text-gray-600 text-base md:text-lg">Découvrez tous les articles de cette catégorie</p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
              <div className="flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full border border-blue-200">
                <FileText className="w-4 h-4" />
                <span className="font-medium">{posts.length} article{posts.length > 1 ? 's' : ''}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-500 bg-gray-100 px-4 py-2 rounded-full">
                <TrendingUp className="w-4 h-4" />
                <span>Mis à jour régulièrement</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contenu */}
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <FileText className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Aucun article disponible</h3>
            <p className="text-gray-600 max-w-md mx-auto mb-8">
              Il n'y a actuellement aucun article dans la catégorie "{category.name}". 
              Revenez plus tard pour découvrir du nouveau contenu.
            </p>
            <button 
              onClick={() => navigateTo('/')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-colors duration-300 font-semibold"
            >
              Explorer d'autres catégories
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Grid des articles */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post, index) => (
                <div
                  key={post.id}
                  className="animate-in fade-in slide-in-from-bottom duration-500"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="bg-white rounded-xl border border-gray-200 shadow-lg hover:shadow-xl hover:border-gray-300 transition-all duration-300 overflow-hidden hover:scale-[1.02] hover:-translate-y-1">
                    <PostCard
                      post={post}
                      onClick={() => navigateTo(`/article/${post.slug}`)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation rapide */}
        {posts.length > 0 && (
          <div className="mt-12 text-center">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center space-x-2 bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-xl transition-colors duration-300 font-semibold"
            >
              <ArrowLeft className="w-5 h-5 rotate-90" />
              <span>Retour en haut</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};