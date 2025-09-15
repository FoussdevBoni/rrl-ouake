import { motion } from 'framer-motion';
import { ArrowRight, Bell, Folder, Newspaper, Clock, Eye, Calendar, User } from 'lucide-react';
import { PostCard } from "../components/common/PostCard";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import usePosts from '../hooks/usePosts';
import { useNavigate } from 'react-router';
import Loader from '../components/ui/Loader';
import { getTimeAgo } from '../functions/getTimeAgo';
import { getImg } from '../functions/extractImageUrlFromContent';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

export const Home = () => {
  const {posts, announcements, categories, loading} = usePosts({
    withAnnouncements: true,
    withCategories: true,
  });
  const navigate = useNavigate();

  if (loading) {
    return <Loader />;
  }

  // Récupérer le dernier article pour le hero
  const latestPost = posts[0];
  const featuredImage = getImg(latestPost.content.rendered);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Marquee de la dernière annonce - Pleine largeur */}
      {announcements.length > 0 && (
        <div className="bg-red-600 text-white py-3 shadow-md relative overflow-hidden w-full">
          <div className="flex items-center">
            <div className="flex items-center space-x-3 px-4 flex-shrink-0">
              <Bell className="w-5 h-5 text-white animate-pulse" />
              <span className="font-semibold text-sm">URGENT :</span>
            </div>
            
            <div className="flex-1 overflow-hidden">
              <div className="animate-marquee whitespace-nowrap">
                <span 
                  className="text-sm font-medium mr-8"
                  dangerouslySetInnerHTML={{ 
                    __html: announcements[0].title.rendered 
                  }}
                />
              </div>
            </div>
            
            <button
              onClick={() => navigate(`/annonce/${announcements[0].slug}`)}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300 mx-4 flex-shrink-0"
            >
              Lire les détails
            </button>
          </div>
        </div>
      )}

      {/* Hero Section - Dernière actualité - Pleine largeur */}
      <motion.section 
        variants={itemVariants}
        className="relative"
        initial="hidden"
        animate="visible"
      >
        {latestPost && (
          <div 
            className="relative min-h-[500px] overflow-hidden shadow-xl cursor-pointer group w-full"
            onClick={() => navigate(`/article/${latestPost.slug}`)}
            style={{
              backgroundImage: featuredImage
                ? `url(${featuredImage})` 
                : 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            {/* Overlay sombre pour la lisibilité */}
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors duration-300"></div>
            
            {/* Badge "À la une" */}
            <div className="absolute top-6 right-6 z-20">
              <Badge className="bg-white/90 text-blue-700 border-0 font-semibold">
                À la une
              </Badge>
            </div>

            {/* Contenu du hero */}
            <div className="relative z-10 h-full flex items-end p-8 lg:p-12">
              <div className="max-w-6xl mx-auto w-full">
                <div className="max-w-3xl space-y-6 text-white">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                  >
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <Newspaper className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium text-red-400 bg-red-500/20 backdrop-blur-sm px-3 py-1 rounded-full border border-red-400/30">
                          Dernière actualité
                        </span>
                      </div>
                    </div>
                    
                    <h1 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-4 drop-shadow-lg">
                      <span 
                        className="hover:text-blue-300 transition-colors"
                        dangerouslySetInnerHTML={{ __html: latestPost.title.rendered }}
                      />
                    </h1>
                    
                    <div 
                      className="text-lg text-white/90 leading-relaxed mb-6 line-clamp-3 drop-shadow"
                      dangerouslySetInnerHTML={{ __html: latestPost.excerpt.rendered }}
                    />

                    <div className="flex items-center space-x-6 text-sm text-white/80 mb-6">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>{getTimeAgo(latestPost.date)}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>Equipe de rédaction</span>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/article/${latestPost.slug}`);
                      }}
                      className="group flex items-center space-x-3 bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-white/30"
                    >
                      <span>Lire l'article complet</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Placeholder si pas d'image */}
            {!featuredImage && (
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <Newspaper className="w-32 h-32 text-white" />
              </div>
            )}
          </div>
        )}
      </motion.section>

      <motion.div 
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Annonces urgentes - Autres annonces */}
        {announcements.length > 1 && (
          <motion.section variants={itemVariants}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-600 rounded-xl flex items-center justify-center">
                  <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Autres annonces importantes</h2>
                  <p className="text-sm sm:text-base text-gray-600">Informations officielles de votre commune</p>
                </div>
              </div>
              <Badge className="bg-red-100 text-red-700 px-3 sm:px-4 py-2 rounded-full font-medium border border-red-200 w-fit text-sm">
                {announcements.length - 1} annonces
              </Badge>
            </div>
            
            <div className="space-y-4">
              {announcements.slice(1).map((announcement, index) => (
                <motion.div
                  key={announcement.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ scale: 1.01 }}
                  className="group"
                >
                  <Card
                    onClick={() => navigate(`/annonce/${announcement.slug}`)}
                    className="p-6 bg-white border border-gray-200 hover:border-red-300 hover:shadow-lg transition-all duration-300 cursor-pointer rounded-xl"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-3 h-3 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <Badge className="bg-red-50 text-red-600 border border-red-200 text-xs font-medium">
                            Urgent
                          </Badge>
                          <div className="flex items-center space-x-2 text-gray-500 text-sm">
                            <Clock className="w-4 h-4" />
                            <span>{getTimeAgo(announcement.date)}</span>
                          </div>
                        </div>
                        <h3 
                          className="font-semibold text-gray-900 mb-2 group-hover:text-red-600 transition-colors line-clamp-2"
                          dangerouslySetInnerHTML={{ __html: announcement.title.rendered }}
                        />
                        <div 
                          className="text-gray-600 line-clamp-2 text-sm"
                          dangerouslySetInnerHTML={{ __html: announcement.excerpt.rendered }}
                        />
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-red-500 group-hover:translate-x-1 transition-all flex-shrink-0" />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Catégories */}
        <motion.section variants={itemVariants}>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Explorez par catégorie</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Trouvez rapidement l'information qui vous intéresse
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -4 }}
                className="group"
              >
                <Card
                  onClick={() => navigate(`/categorie/${category.slug}`)}
                  className="p-6 text-center bg-white border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 cursor-pointer rounded-xl"
                >
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-700 transition-colors duration-300">
                    <Folder className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h3>
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                    <Eye className="w-4 h-4" />
                    <span>{category.count} articles</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Articles récents */}
        <motion.section variants={itemVariants}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
  <div className="flex items-center space-x-4">
    <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center">
      <Newspaper className="w-5 h-5 text-white" />
    </div>
    <div>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Autres actualités</h2>
      <p className="text-gray-600 text-sm sm:text-base">Les dernières informations</p>
    </div>
  </div>

  <button
    onClick={() => navigate(`/categorie/tous`)}
    className="flex items-center justify-center space-x-2 w-full sm:w-auto px-4 py-2
     bg-gray-800 hover:bg-gray-900 text-white rounded-xl font-medium transition-colors duration-300"
  >
    <span>Voir tout</span>
    <ArrowRight className="w-4 h-4" />
  </button>
</div>

          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(1).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -4 }}
                className="h-full"
              >
                <div className="bg-white border border-gray-200 rounded-xl hover:border-gray-300 hover:shadow-lg transition-all duration-300 overflow-hidden h-full">
                  <PostCard
                    post={post}
                    onClick={() => navigate(`/article/${post.slug}`)}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Newsletter CTA */}
        <motion.section
          variants={itemVariants}
          className="text-center py-12"
        >
          <div className="bg-blue-600 rounded-2xl p-10 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">Restez informé</h3>
              <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
                Recevez les dernières actualités directement dans votre boîte mail
              </p>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors duration-300">
                S'abonner à la newsletter
              </button>
            </div>
          </div>
        </motion.section>
      </motion.div>
      
     
    </div>
  );
};