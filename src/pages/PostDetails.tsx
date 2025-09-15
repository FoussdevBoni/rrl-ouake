import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, ChevronUp, Eye, Share2, Bookmark, Clock, Home, ArrowRight,
   User } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { getImg } from '../functions/extractImageUrlFromContent';
import { useNavigate, useParams } from 'react-router-dom';
import { formatDate } from '../utils/date';
import { usePost } from '../hooks/usePost';
import Loader from '../components/ui/Loader';
import SEO from '../components/ui/SEO';
import { stripHtml } from '../functions/stripHtml';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export const PostDetail = () => {
  const { slug } = useParams<{ slug: string }>()  // récupère le slug
  const {post , similarPosts , loading} = usePost(slug || "")
  const navigate = useNavigate()

  const navigateTo = (path: string) => {
   navigate(path)
  };

  if (!post || loading) {
    return (
       <Loader />
    );
  }

  const featuredImage = getImg(post.content.rendered);
  const categories = post._embedded?.['wp:term']?.[0] || [];

  return (
    <div className="min-h-screen bg-gray-50">
       <SEO
                title={post.title.rendered} 
                 description={stripHtml(post.excerpt.rendered)} 
            />
      {/* Hero Section Full Width */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-[60vh] lg:h-[70vh] overflow-hidden"
      >
        {featuredImage ? (
          <>
            <motion.img
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              src={featuredImage}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          </>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800" />
        )}
        
        {/* Navigation overlay */}
        <div className="absolute top-8 left-8 z-10">
          <motion.button
            onClick={() => navigateTo('/')}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ x: -5 }}
            className="flex items-center space-x-2 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full hover:bg-white/30 transition-all"
          >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">Retour</span>
          </motion.button>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-16">
          <div className="max-w-4xl">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-wrap gap-2 mb-4"
            >
              {categories.map((category: any, index: number) => (
                <motion.div
                  key={category.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <Badge
                    onClick={() => navigate(`/categorie/${category.slug}`)}
                    className="bg-white/20 backdrop-blur-md text-white border-white/30 hover:bg-white/30 cursor-pointer"
                  >
                    {category.name}
                  </Badge>
                </motion.div>
              ))}
            </motion.div>
            
            <motion.h1
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
              dangerouslySetInnerHTML={{ __html: post.title.rendered }}
            />
            
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex items-center space-x-6 text-white/80"
            >
              <div className="flex items-center space-x-2">
                <Calendar size={18} />
                <span>{formatDate(post.date)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={18} />
                <span>5 min de lecture</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Main Content - Two Column Layout on Desktop */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-12"
      >
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Article Content - Left Column on Desktop */}
          <motion.article 
            variants={itemVariants}
            className="lg:col-span-8"
          >
            <div className="bg-white p-4 lg:p-12">
              {/* Action Bar */}
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Ouaké Web</div>
                    <div className="text-sm text-gray-500">Équipe éditoriale</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-gray-100 hover:bg-blue-100 rounded-xl flex items-center justify-center text-gray-600 hover:text-blue-600 transition-all"
                      onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: post.title.rendered,
                        url: window.location.href
                      });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                      alert('Lien copié dans le presse-papiers !');
                    }
                  }}
                  >
                    <Share2 size={18} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-gray-100 hover:bg-red-100 rounded-xl flex items-center justify-center text-gray-600 hover:text-red-600 transition-all"
                  >
                    <Bookmark size={18} />
                  </motion.button>
                </div>
              </div>

              {/* Article Content */}
              <div
                className="prose prose-lg max-w-none text-gray-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: post.content.rendered }}
                style={{
                  lineHeight: '1.8',
                }}
              />

              {/* Engagement Section */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="w-full flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl transition-all"
                  >
                    <ChevronUp size={18} />
                    <span>Haut de page</span>
                  </motion.button>
              </div>
            </div>
          </motion.article>

          {/* Sidebar - Right Column on Desktop */}
          <motion.aside 
            variants={itemVariants}
            className="lg:col-span-4 mt-8 lg:mt-0 bg-gray-50"
          >
            <div className="lg:sticky lg:top-8 space-y-6 p-6">
              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-4">Actions rapides</h3>
                <div className="space-y-3">
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="w-full flex items-center space-x-3 text-left p-3 rounded-xl hover:bg-blue-50 transition-all group"
                      onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: post.title.rendered,
                        url: window.location.href
                      });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                      alert('Lien copié dans le presse-papiers !');
                    }
                  }}
                  
                  >
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                      <Share2 size={16} className="text-blue-600" />
                    </div>
                    <span className="text-gray-700 group-hover:text-blue-700">Partager l'article</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="w-full flex items-center space-x-3 text-left p-3 rounded-xl hover:bg-red-50 transition-all group"
                  >
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                      <Bookmark size={16} className="text-red-600" />
                    </div>
                    <span className="text-gray-700 group-hover:text-red-700">Sauvegarder</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ x: 5 }}
                    onClick={() => navigateTo('/')}
                    className="w-full flex items-center space-x-3 text-left p-3 rounded-xl hover:bg-gray-100 transition-all group"
                  >
                    <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center group-hover:bg-gray-300 transition-colors">
                      <Home size={16} className="text-gray-600" />
                    </div>
                    <span className="text-gray-700 group-hover:text-gray-800">Retour à l'accueil</span>
                  </motion.button>
                </div>
              </div>

              {/* Similar Articles */}
              {similarPosts && similarPosts.length > 0 && (
                <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-6 flex items-center space-x-2">
                    <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Eye size={14} className="text-blue-600" />
                    </div>
                    <span>Articles similaires</span>
                  </h3>
                  
                  <div className="space-y-4">
                    {similarPosts.slice(0, 4).map((similarPost, index) => (
                      <motion.div
                        key={similarPost.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 + 0.5 }}
                        whileHover={{ x: 5 }}
                        onClick={() => navigateTo(`/article/${similarPost.slug}`)}
                        className="group cursor-pointer p-4 rounded-xl hover:bg-gray-50 transition-all border border-transparent hover:border-gray-200"
                      >
                        <h4 
                          className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors mb-2 line-clamp-2 text-sm"
                          dangerouslySetInnerHTML={{ __html: similarPost.title.rendered }}
                        />
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{formatDate(similarPost.date)}</span>
                          <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition-colors font-medium"
                  >
                    Voir plus d'articles
                  </motion.button>
                </div>
              )}

              {/* Newsletter Signup */}
              <div className="bg-blue-600 rounded-xl p-6 text-white border border-blue-700">
                <h3 className="font-bold mb-2">Restez informé</h3>
                <p className="text-sm text-blue-100 mb-4">Recevez nos derniers articles directement dans votre boîte mail.</p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Votre email"
                    className="w-full px-4 py-2 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-white text-blue-600 py-2 rounded-xl hover:bg-gray-100 transition-all font-medium"
                  >
                    S'abonner
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </motion.div>
    </div>
  );
};