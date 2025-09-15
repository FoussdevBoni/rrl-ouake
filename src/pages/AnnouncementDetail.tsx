import { Badge } from '../components/ui/Badge';
import { getImg } from '../functions/extractImageUrlFromContent';
import { ArrowLeft, Calendar, Clock, AlertTriangle, Share2, ChevronUp } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { formatDate } from '../utils/date';
import { useAnnouncement } from '../hooks/useAnnouncement';
import Loader from '../components/ui/Loader';
import SEO from '../components/ui/SEO';
import { stripHtml } from '../functions/stripHtml';

export const AnnouncementDetail= () => {
    const navigate = useNavigate()
      const { slug } = useParams<{ slug: string }>()  // récupère le slug

   const {announcement , loading} = useAnnouncement(slug || "")

  if (loading || !announcement) {
    return (
      <Loader />
    );
  }

  const featuredImage = getImg(announcement.content.rendered);

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
          title={announcement.title.rendered} 
           description={stripHtml(announcement.excerpt.rendered)} 
      />
      {/* Container principal avec marges adaptatives */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {/* Bouton retour amélioré */}
        <button 
          onClick={() => navigate('/annonces')}
          className="group flex items-center space-x-3 mb-6 sm:mb-8 px-4 py-3 rounded-xl bg-white shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-red-300"
        >
          <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-200 transition-colors">
            <ArrowLeft className="w-4 h-4 text-red-600 group-hover:-translate-x-1 transition-transform" />
          </div>
          <span className="font-semibold text-gray-700 group-hover:text-red-600 transition-colors">
            Retour aux annonces
          </span>
        </button>

        <article className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          
          {/* Image mise en avant */}
          {featuredImage && (
            <div className="relative">
              <img
                src={featuredImage}
                alt={announcement.title.rendered}
                className="w-full h-48 sm:h-64 md:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
            </div>
          )}

          <div className="p-4 sm:p-6 md:p-8 lg:p-12">
            
            {/* Header avec badges et meta - Stack sur mobile */}
            <header className="mb-8 sm:mb-10">
              {/* Badges - Stack verticalement sur mobile */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 mb-6">
                {announcement.acf?.is_important && (
                  <Badge variant="important" className="bg-red-600 text-white px-4 py-2 rounded-full font-semibold shadow-lg w-fit">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Annonce importante
                  </Badge>
                )}
                <div className="flex items-center space-x-2 text-gray-500 bg-gray-100 px-4 py-2 rounded-full w-fit">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Publié récemment</span>
                </div>
              </div>
              
              <h1 
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight"
                dangerouslySetInnerHTML={{ __html: announcement.title.rendered }}
              />
              
              {/* Métadonnées - Stack verticalement sur mobile avec plus d'espace */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 sm:gap-6 text-gray-600">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="font-medium text-sm sm:text-base">Publié le {formatDate(announcement.date)}</span>
                </div>
                
                {announcement.acf?.expiry_date && (
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4 text-red-600" />
                    </div>
                    <span className="font-medium text-sm sm:text-base">Expire le {formatDate(announcement.acf.expiry_date)}</span>
                  </div>
                )}
              </div>
            </header>

            {/* Contenu principal avec meilleure lisibilité */}
            <div className="mb-8 sm:mb-12">
              <div 
                className="prose prose-sm sm:prose-base lg:prose-lg max-w-none text-gray-800 leading-relaxed [&>p]:mb-4 sm:[&>p]:mb-6 [&>h2]:text-xl sm:[&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-gray-900 [&>h2]:mt-6 sm:[&>h2]:mt-8 [&>h2]:mb-3 sm:[&>h2]:mb-4 [&>h3]:text-lg sm:[&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-gray-800 [&>h3]:mt-4 sm:[&>h3]:mt-6 [&>h3]:mb-2 sm:[&>h3]:mb-3 [&>ul]:space-y-2 [&>ol]:space-y-2 [&_li]:text-gray-700"
                dangerouslySetInnerHTML={{ __html: announcement.content.rendered }}
                style={{ lineHeight: '1.7' }}
              />
            </div>

            {/* Barre de partage - Meilleur layout mobile */}
            <div className="bg-red-50 rounded-xl p-4 sm:p-6 mb-6 sm:mb-8 border border-red-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-start sm:items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Share2 className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">Partager cette annonce</h3>
                    <p className="text-sm text-gray-600">Informez votre entourage</p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: announcement.title.rendered,
                        url: window.location.href
                      });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                      alert('Lien copié dans le presse-papiers !');
                    }
                  }}
                  className="bg-white text-red-600 px-4 py-2 rounded-xl hover:bg-red-50 transition-colors font-semibold shadow-sm w-full sm:w-auto border border-red-200"
                >
                  Partager
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Footer avec actions - Meilleur responsive */}
        <footer className="mt-6 sm:mt-8 bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-200">
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center sm:gap-4">
            <button 
              onClick={() => navigate('/annonces')}
              className="flex items-center  bg-gray-800 hover:bg-gray-900 justify-center space-x-3  text-white px-6 py-3 
              rounded-xl hover:shadow-lg transition-all duration-300 font-semibold
               order-2 sm:order-1"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Retour aux annonces</span>
            </button>
            
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center justify-center space-x-3 bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-xl transition-colors font-semibold order-1 sm:order-2"
            >
              <ChevronUp className="w-5 h-5" />
              <span>Haut de page</span>
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};